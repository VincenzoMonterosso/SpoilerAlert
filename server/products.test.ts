import request from "supertest";
import { describe, it, expect, vi } from "vitest";
import { app } from "./app";

vi.mock("@clerk/express", () => ({
  clerkMiddleware: () => (_req: unknown, _res: unknown, next: () => void) => next(),
}));

function openFoodFactsReturns(data: object) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ json: async () => data }));
}

describe("GET /products/:barcode", () => {
  it("rejects a barcode that isn't all digits", async () => {
    const res = await request(app).get("/products/12ab");
    expect(res.status).toBe(400);
  });

  it("returns the product name", async () => {
    openFoodFactsReturns({ product: { product_name: "Nutella" } });
    const res = await request(app).get("/products/3017624010701");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ name: "Nutella" });
  });

  it("returns 404 for an unknown barcode", async () => {
    openFoodFactsReturns({ status: 0 });
    const res = await request(app).get("/products/0000000000000");
    expect(res.status).toBe(404);
  });
});
