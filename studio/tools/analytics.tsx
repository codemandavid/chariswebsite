import { definePlugin } from "sanity";
import { Box, Button, Card, Flex, Heading, Spinner, Stack, Text } from "@sanity/ui";
import { useMemo, useState } from "react";
import { SITE_URL, useSiteApi } from "./api";

type Row = { k: string; views: number; visitors: number };
type Report = {
  since: string;
  days: number;
  totals: { views: number; visitors: number };
  perDay: Row[];
  pages: Row[];
  referrers: Row[];
  locales: Row[];
  devices: Row[];
  countries: Row[];
};

const FLAME = "#e5391f";
const AMBER = "#f59e1b";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <Card padding={4} radius={3} shadow={1}>
      <Stack gap={3}>
        <Text size={1} muted>{label}</Text>
        <Heading size={4}>{value}</Heading>
      </Stack>
    </Card>
  );
}

function Bars({ rows }: { rows: Row[] }) {
  const max = Math.max(1, ...rows.map((r) => r.views));
  const w = 760;
  const h = 180;
  const bw = w / rows.length;
  return (
    <svg viewBox={`0 0 ${w} ${h + 22}`} style={{ width: "100%", height: "auto" }} role="img" aria-label="Page views per day">
      {rows.map((r, i) => {
        const vh = (r.views / max) * h;
        const uh = (r.visitors / max) * h;
        return (
          <g key={r.k}>
            <title>{`${r.k}: ${r.views} views, ${r.visitors} visitors`}</title>
            <rect x={i * bw + bw * 0.12} y={h - vh} width={bw * 0.76} height={vh} rx={2} fill={AMBER} opacity={0.45} />
            <rect x={i * bw + bw * 0.28} y={h - uh} width={bw * 0.44} height={uh} rx={2} fill={FLAME} />
          </g>
        );
      })}
      <line x1={0} x2={w} y1={h} y2={h} stroke="currentColor" opacity={0.15} />
      {[0, Math.floor(rows.length / 2), rows.length - 1].map((i) =>
        rows[i] ? (
          <text key={i} x={Math.min(Math.max(i * bw + bw / 2, 30), w - 30)} y={h + 16} fontSize={11} textAnchor="middle" fill="currentColor" opacity={0.6}>
            {rows[i].k.slice(5)}
          </text>
        ) : null,
      )}
    </svg>
  );
}

function Table({ title, rows, label = (k: string) => k }: { title: string; rows: Row[]; label?: (k: string) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.views));
  return (
    <Card padding={4} radius={3} shadow={1}>
      <Stack gap={4}>
        <Text weight="semibold">{title}</Text>
        {rows.length === 0 ? <Text size={1} muted>No data yet</Text> : null}
        {rows.map((r) => (
          <Box key={r.k} style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, width: `${(r.views / max) * 100}%`, background: "rgba(245,158,27,.15)", borderRadius: 4 }} />
            <Flex justify="space-between" padding={2} style={{ position: "relative" }} gap={3}>
              <Text size={1} textOverflow="ellipsis">{label(r.k)}</Text>
              <Text size={1} muted>{r.views} · {r.visitors}</Text>
            </Flex>
          </Box>
        ))}
      </Stack>
    </Card>
  );
}

const LANG: Record<string, string> = { en: "English", de: "Deutsch" };

function AnalyticsView() {
  const [days, setDays] = useState(30);
  const { data, error, loading, reload } = useSiteApi<Report>(`/api/analytics?days=${days}`);
  const avg = useMemo(() => (data ? (data.totals.views / Math.max(1, data.totals.visitors)).toFixed(1) : "–"), [data]);

  return (
    <Box padding={[3, 4, 5]} style={{ maxWidth: 1100, margin: "0 auto" }}>
      <Stack gap={5}>
        <Flex align="center" justify="space-between" wrap="wrap" gap={3}>
          <Stack gap={2}>
            <Heading size={3}>Website visitors</Heading>
            <Text size={1} muted>Cookieless &amp; anonymous · {SITE_URL}</Text>
          </Stack>
          <Flex gap={2}>
            {[7, 30, 90, 365].map((d) => (
              <Button key={d} mode={d === days ? "default" : "ghost"} tone="primary" text={d === 365 ? "1 year" : `${d} days`} onClick={() => setDays(d)} />
            ))}
            <Button mode="bleed" text="↻" onClick={reload} />
          </Flex>
        </Flex>

        {loading && !data ? (
          <Flex justify="center" padding={6}><Spinner muted /></Flex>
        ) : error ? (
          <Card padding={4} tone="critical" radius={3}><Text>{error}</Text></Card>
        ) : data ? (
          <>
            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
              <Stat label="Visitors" value={data.totals.visitors} />
              <Stat label="Page views" value={data.totals.views} />
              <Stat label="Pages per visit" value={avg} />
            </div>
            <Card padding={4} radius={3} shadow={1}>
              <Stack gap={4}>
                <Flex gap={4}>
                  <Text size={1}><span style={{ color: FLAME }}>■</span> Visitors</Text>
                  <Text size={1}><span style={{ color: AMBER }}>■</span> Page views</Text>
                </Flex>
                <Bars rows={data.perDay} />
              </Stack>
            </Card>
            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
              <Table title="Top pages" rows={data.pages} />
              <Table title="Where visitors came from" rows={data.referrers} label={(k) => (k === "(direct)" ? "Direct / unknown" : k)} />
              <Table title="Language" rows={data.locales} label={(k) => LANG[k] ?? k} />
              <Table title="Device" rows={data.devices} />
              <Table title="Country" rows={data.countries} />
            </div>
            <Text size={1} muted>Numbers: views · visitors. A visitor is counted once per day.</Text>
          </>
        ) : null}
      </Stack>
    </Box>
  );
}

export const analyticsTool = definePlugin({
  name: "charis-analytics",
  tools: [{ name: "analytics", title: "Analytics", icon: () => "📈", component: AnalyticsView }],
});
