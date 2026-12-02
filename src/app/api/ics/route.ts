function icsDate(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

export function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const start = p.get("start");
  const end = p.get("end");
  if (!start || !end || isNaN(Date.parse(start)) || isNaN(Date.parse(end))) {
    return new Response("Bad request", { status: 400 });
  }
  const title = (p.get("title") || "Charis Haus").slice(0, 200);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Charis Haus Berlin//Website//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${icsDate(start)}-${title.replace(/\W+/g, "").slice(0, 40)}@charishaus`,
    `DTSTAMP:${icsDate(new Date().toISOString())}`,
    `DTSTART:${icsDate(start)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc((p.get("location") || "").slice(0, 300))}`,
    `DESCRIPTION:${esc((p.get("description") || "").slice(0, 1000))}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="charis-haus-${start.slice(0, 10)}.ics"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
