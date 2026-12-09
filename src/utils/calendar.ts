import { wedding, WeddingEvent } from '../data/wedding';

const pad = (n: number) => String(n).padStart(2, '0');

function utcStamp(d: Date): string {
  return (
    d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
    'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z'
  );
}

/** "2027-01-29" -> "20270129" */
const dateOnly = (iso: string) => iso.replaceAll('-', '');

/** The day after an ISO date, as YYYYMMDD (all-day events end on the next day). */
function nextDay(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1));
  return next.getUTCFullYear() + pad(next.getUTCMonth() + 1) + pad(next.getUTCDate());
}

const DURATION_MS = 4 * 60 * 60 * 1000;

function timedRange(ev: WeddingEvent): { start: string; end: string } {
  const start = new Date(`${ev.isoDate}T${ev.time}:00+05:30`);
  return { start: utcStamp(start), end: utcStamp(new Date(start.getTime() + DURATION_MS)) };
}

const title = (ev: WeddingEvent) =>
  `${ev.name} – ${wedding.bride.name} & ${wedding.groom.name}`;

const location = (ev: WeddingEvent) =>
  [ev.venueEn, ev.address].filter(Boolean).join(', ');

const description = (ev: WeddingEvent) =>
  `${ev.name} (${ev.hindiName}) – ${wedding.bride.name} & ${wedding.groom.name}.\n` +
  `${ev.weekdayEn}, ${ev.dateEn}${ev.timeLabel ? ' · ' + ev.timeLabel : ''}\n${location(ev)}`;

export function googleCalendarUrl(ev: WeddingEvent): string {
  const dates = ev.time
    ? (() => { const r = timedRange(ev); return `${r.start}/${r.end}`; })()
    : `${dateOnly(ev.isoDate)}/${nextDay(ev.isoDate)}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title(ev),
    dates,
    details: description(ev),
    location: location(ev),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcs(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** RFC 5545 line folding at 75 octets, measured in UTF-8 bytes (Devanagari is multi-byte). */
function fold(line: string, max = 75): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= max) return line;
  let out = '';
  let bytes = 0;
  let first = true;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    const limit = first ? max : max - 1;
    if (bytes + b > limit) {
      out += '\r\n ';
      bytes = 1 + b;
      first = false;
    } else {
      bytes += b;
    }
    out += ch;
  }
  return out;
}

/** Downloads one .ics file containing every event (works with Apple Calendar & Outlook). */
export function downloadIcs(events: WeddingEvent[] = wedding.events): void {
  const stamp = utcStamp(new Date());
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Seema and Naval Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  for (const ev of events) {
    lines.push('BEGIN:VEVENT', `UID:${ev.id}-${ev.isoDate}@seema-naval-wedding`, `DTSTAMP:${stamp}`);
    if (ev.time) {
      const r = timedRange(ev);
      lines.push(`DTSTART:${r.start}`, `DTEND:${r.end}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${dateOnly(ev.isoDate)}`, `DTEND;VALUE=DATE:${nextDay(ev.isoDate)}`);
    }
    lines.push(
      `SUMMARY:${escapeIcs(title(ev))}`,
      `DESCRIPTION:${escapeIcs(description(ev))}`,
      `LOCATION:${escapeIcs(location(ev))}`,
      'STATUS:CONFIRMED',
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeIcs(`Tomorrow: ${title(ev)}`)}`,
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');

  const blob = new Blob([lines.map((l) => fold(l)).join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${wedding.bride.name}_${wedding.groom.name}_Wedding.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
