import { Html, Body, Container, Heading, Text, Button } from "@react-email/components";

type Item = { id: number; name: string; expiration: Date };

export function AlertEmail({ items }: { items: Item[] }) {
  return (
    <Html>
      <Body style={{ fontFamily: "Helvetica, Arial, sans-serif", color: "#1c1917" }}>
        <Container style={{ maxWidth: 480, padding: 24 }}>
          <Heading>
            Spoiler <span style={{ color: "#f97316" }}>Alert</span>
          </Heading>
          <Text>The following items in your pantry is about to expire.</Text>
          {items.map((item) => (
            <Text key={item.id}>
              <b>{item.name}</b> · {item.expiration.toISOString().slice(0, 10)}
            </Text>
          ))}
          <Button
            href={`${process.env.APP_URL ?? "http://localhost:5173"}/pantry`}
            style={{ background: "#f97316", color: "#fff", padding: "12px 24px", borderRadius: 999 }}
          >
            Open your pantry
          </Button>
        </Container>
      </Body>
    </Html>
  );
}
