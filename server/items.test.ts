import request from "supertest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { app } from "./app";

const { getAuth, getUser, prisma } = vi.hoisted(() => ({
  getAuth: vi.fn(),
  getUser: vi.fn(),
  prisma: {
    item: { findMany: vi.fn(), create: vi.fn(), updateMany: vi.fn(), deleteMany: vi.fn() },
    user: { findUnique: vi.fn(), create: vi.fn() },
  },
}));

vi.mock("@clerk/express", () => ({
  clerkMiddleware: () => (_req: unknown, _res: unknown, next: () => void) => next(),
  getAuth,
  clerkClient: { users: { getUser } },
}));
vi.mock("./lib/prisma", () => ({ prisma }));

const milk = { name: "Milk", expiration: "2026-12-12" };

beforeEach(() => {
  vi.clearAllMocks();
  getAuth.mockReturnValue({ userId: "user_a" });
});

describe("auth", () => {
  it("rejects signed-out requests", async () => {
    getAuth.mockReturnValue({ userId: null });
    const res = await request(app).get("/items");
    expect(res.status).toBe(401);
    expect(prisma.item.findMany).not.toHaveBeenCalled();
  });
});

describe("GET /items", () => {
  it("returns only the signed-in user's items", async () => {
    prisma.item.findMany.mockResolvedValue([{ id: 1, ...milk }]);
    const res = await request(app).get("/items");
    expect(res.body).toEqual([{ id: 1, ...milk }]);
    expect(prisma.item.findMany).toHaveBeenCalledWith(expect.objectContaining({ where: { userId: "user_a" } }));
  });
});

describe("POST /items", () => {
  it("requires a name and expiration", async () => {
    const res = await request(app).post("/items").send({ name: "Milk" });
    expect(res.status).toBe(400);
    expect(prisma.item.create).not.toHaveBeenCalled();
  });

  it("creates the user with their Clerk email on their first item", async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    getUser.mockResolvedValue({ primaryEmailAddress: { emailAddress: "a@example.com" } });
    prisma.item.create.mockResolvedValue({ id: 1, ...milk });
    const res = await request(app).post("/items").send(milk);
    expect(res.status).toBe(201);
    expect(prisma.user.create).toHaveBeenCalledWith({ data: { id: "user_a", email: "a@example.com" } });
  });

  it("skips creating the user once they exist", async () => {
    prisma.user.findUnique.mockResolvedValue({ id: "user_a" });
    prisma.item.create.mockResolvedValue({ id: 2, ...milk });
    const res = await request(app).post("/items").send(milk);
    expect(res.status).toBe(201);
    expect(getUser).not.toHaveBeenCalled();
    expect(prisma.user.create).not.toHaveBeenCalled();
  });
});

describe("PATCH /items/:id", () => {
  it("updates the user's own item and re-arms the alert for a new date", async () => {
    prisma.item.updateMany.mockResolvedValue({ count: 1 });
    const res = await request(app).patch("/items/1").send({ quantity: 2, expiration: "2026-12-20" });
    expect(res.status).toBe(204);
    expect(prisma.item.updateMany).toHaveBeenCalledWith({
      where: { id: 1, userId: "user_a" },
      data: { quantity: 2, expiration: new Date("2026-12-20"), notified: null },
    });
  });

  it("returns 404 for another user's item", async () => {
    prisma.item.updateMany.mockResolvedValue({ count: 0 });
    const res = await request(app).patch("/items/99").send({ quantity: 2 });
    expect(res.status).toBe(404);
  });
});

describe("DELETE /items/:id", () => {
  it("deletes the user's own item", async () => {
    prisma.item.deleteMany.mockResolvedValue({ count: 1 });
    const res = await request(app).delete("/items/1");
    expect(res.status).toBe(204);
    expect(prisma.item.deleteMany).toHaveBeenCalledWith({ where: { id: 1, userId: "user_a" } });
  });

  it("returns 404 for another user's item", async () => {
    prisma.item.deleteMany.mockResolvedValue({ count: 0 });
    const res = await request(app).delete("/items/99");
    expect(res.status).toBe(404);
  });
});
