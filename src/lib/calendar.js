// Builds and downloads an RFC 5545 (.ics) event for the marriage ceremony.

const pad = (n) => String(n).padStart(2, '0');

const toICSDate = (date) =>
  `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T` +
  `${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;

const escapeText = (value) =>
  value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

// Lines longer than 75 octets must be folded (RFC 5545 section 3.1).
const encoder = new TextEncoder();
const fold = (line) => {
  if (encoder.encode(line).length <= 75) return line;
  const out = [];
  let current = '';
  let size = 0;
  for (const ch of line) {
    const chSize = encoder.encode(ch).length;
    const limit = out.length === 0 ? 75 : 74; // continuation lines start with a space
    if (size + chSize > limit) {
      out.push(current);
      current = '';
      size = 0;
    }
    current += ch;
    size += chSize;
  }
  out.push(current);
  return out.join('\r\n ');
};

export function buildWeddingICS(now = new Date()) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sowmya and Prabhu Prudhvi Raj//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:marriage-20261216-sowmya-prabhu-prudhvi-raj@wedding-invitation',
    `DTSTAMP:${toICSDate(now)}`,
    // 10:15 AM IST to 2:00 PM IST
    'DTSTART:20261216T044500Z',
    'DTEND:20261216T083000Z',
    `SUMMARY:${escapeText('Wedding of Sowmya & Prabhu Prudhvi Raj')}`,
    `LOCATION:${escapeText('Shubham Function Hall, Prakash Nagar, Narasaraopet')}`,
    `DESCRIPTION:${escapeText(
      'Holy Matrimony of Chi.Sow. Sowmya MBA., with Chi. Prabhu Prudhvi Raj MS,\n' +
        'Marriage at 10:15 a.m. IST\n' +
        'To be solemnized by Lt. Col. Gera Thomas Garu, Salvation Army, Divisional Commander, Tenali.\n' +
        'Lunch from 12:00 p.m.'
    )}`,
    'STATUS:CONFIRMED',
    'TRANSP:OPAQUE',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'TRIGGER:-P1D',
    `DESCRIPTION:${escapeText('Wedding of Sowmya & Prabhu Prudhvi Raj tomorrow')}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}

export function downloadWeddingICS() {
  const blob = new Blob([buildWeddingICS()], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Sowmya-Prabhu-Prudhvi-Raj-Wedding.ics';
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
