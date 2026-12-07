// Single source of truth for every date, venue and link on the site.

// 16 December 2026, 10:15 AM IST (UTC+05:30) === 04:45 UTC.
// Stored as an absolute UTC instant, so the countdown is correct in every
// visitor time zone and needs no time-zone library.
export const WEDDING_START_UTC = Date.UTC(2026, 11, 16, 4, 45, 0);

export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'reception', label: 'Reception' },
  { id: 'countdown', label: 'Countdown' },
];

const mapsSearch = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const WEDDING_VENUE_MAP = mapsSearch('Shubham Function Hall, Prakash Nagar, Narasaraopet');
export const RECEPTION_VENUE_MAP = mapsSearch(
  'Hotel Sudarshan Grand, Near Metro Station, RTC X Road, Hyderabad'
);

// Background music starts when a guest opens the invitation; the nav button mutes it.
// Optional music file placed in /public (e.g. 'music.mp3').
// Leave empty to use the built-in, original ambient score generated in the browser.
// Only use audio you have the rights to.
export const MUSIC_FILE = '';
