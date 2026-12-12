import { render } from "@react-email/components";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AlertEmail } from "./email";
import { sendAlerts } from "./alerts";

const { send, findMany, updateMany } = vi.hoisted(() => ({
  send: vi.fn(),
  findMany: vi.fn(),
  updateMany: vi.fn(),
}));

vi.mock("resend", () => ({ Resend: class { emails = { send }; } }));
vi.mock("./lib/prisma", () => ({ prisma: { user: { findMany }, item: { updateMany } } }));

const milk = { id: 1, name: "Milk", expiration: new Date("2026-12-12") };

describe("AlertEmail", () => {
  it("lists each item and links to the pantry", async () => {
    const html = await render(<AlertEmail items={[milk]} />);
    expect(html).toContain("Milk");
    expect(html).toContain("2026-12-12");
    expect(html).toContain("/pantry");
  });

  it("escapes HTML in item names", async () => {
    const html = await render(<AlertEmail items={[{ ...milk, name: "<b>Milk</b>" }]} />);
    expect(html).toContain("&lt;b&gt;Milk");
  });
});

describe("sendAlerts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    findMany.mockResolvedValue([{ email: "user@example.com", items: [milk] }]);
  });

  it("emails the user and marks their items as notified", async () => {
    send.mockResolvedValue({ error: null });
    await sendAlerts();
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ to: "user@example.com" }));
    expect(updateMany).toHaveBeenCalledWith(expect.objectContaining({ where: { id: { in: [1] } } }));
  });

  it("leaves items unmarked when the email fails, so they retry tomorrow", async () => {
    send.mockResolvedValue({ error: { message: "rejected" } });
    vi.spyOn(console, "error").mockImplementation(() => {});
    await sendAlerts();
    expect(updateMany).not.toHaveBeenCalled();
  });
});
