import { definePlugin } from "sanity";
import { Badge, Box, Button, Card, Flex, Heading, Spinner, Stack, Text } from "@sanity/ui";
import { useSiteApi } from "./api";

type Msg = { id: number; ts: number; name: string; email: string; topic: string; message: string; locale: string; emailed: number };

const TOPIC: Record<string, string> = { general: "Question", visit: "Visit", prayer: "Prayer request", serve: "Get involved" };

function MessagesView() {
  const { data, error, loading, reload } = useSiteApi<{ messages: Msg[] }>("/api/messages");
  return (
    <Box padding={[3, 4, 5]} style={{ maxWidth: 900, margin: "0 auto" }}>
      <Stack gap={5}>
        <Flex align="center" justify="space-between">
          <Stack gap={2}>
            <Heading size={3}>Messages</Heading>
            <Text size={1} muted>From the contact form on the website</Text>
          </Stack>
          <Button mode="ghost" text="Refresh" onClick={reload} />
        </Flex>
        {loading && !data ? <Flex justify="center" padding={6}><Spinner muted /></Flex> : null}
        {error ? <Card padding={4} tone="critical" radius={3}><Text>{error}</Text></Card> : null}
        {data?.messages.length === 0 ? <Text muted>No messages yet.</Text> : null}
        {data?.messages.map((m) => (
          <Card key={m.id} padding={4} radius={3} shadow={1} tone={m.topic === "prayer" ? "caution" : "default"}>
            <Stack gap={3}>
              <Flex justify="space-between" align="center" wrap="wrap" gap={2}>
                <Text weight="semibold">{m.name}</Text>
                <Flex gap={2}>
                  <Badge tone="primary">{TOPIC[m.topic] ?? m.topic}</Badge>
                  <Badge>{(m.locale || "").toUpperCase()}</Badge>
                </Flex>
              </Flex>
              <Text size={1} muted>
                <a href={`mailto:${m.email}`}>{m.email}</a> · {new Date(m.ts).toLocaleString("de-DE", { timeZone: "Europe/Berlin" })}
              </Text>
              <Text style={{ whiteSpace: "pre-wrap" }}>{m.message}</Text>
            </Stack>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}

export const messagesTool = definePlugin({
  name: "charis-messages",
  tools: [{ name: "messages", title: "Messages", icon: () => "✉️", component: MessagesView }],
});
