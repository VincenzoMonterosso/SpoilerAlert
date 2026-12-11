import { Resend } from "resend";
import { prisma } from "./lib/prisma";
import { AlertEmail } from "./email";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendAlerts() {
  const soon = new Date();
  soon.setDate(soon.getDate() + 3);
  const due = { notified: null, expiration: { lte: soon } };

  const users = await prisma.user.findMany({
    where: { items: { some: due } },
    include: { items: { where: due, orderBy: { expiration: "asc" } } },
  });

  for (const user of users) {
    const { error } = await resend.emails.send({
      from: "Spoiler Alert <onboarding@resend.dev>",
      to: user.email,
      subject: "Items Expiring Soon",
      react: AlertEmail({ items: user.items }),
    });
    if (error) {
      console.error(`Alert to ${user.email} failed:`, error.message);
      continue;
    }
    await prisma.item.updateMany({
      where: { id: { in: user.items.map((item) => item.id) } },
      data: { notified: new Date() },
    });
  }
}
