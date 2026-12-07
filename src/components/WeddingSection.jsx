import { Calendar, MapPin, UtensilsCrossed } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import EventCard from './EventCard.jsx';
import { Cross, Rings } from './Ornaments.jsx';
import { WEDDING_VENUE_MAP } from '../data/wedding.js';

const CrossIcon = () => <Cross size={20} strokeWidth={1.1} />;

const DETAILS = [
  { icon: Calendar, label: 'Marriage', strong: true, lines: ['On Wednesday 16th', 'December 2026', 'at 10-15 a.m.'] },
  { icon: MapPin, label: 'Venue', lines: ['Shubham Function Hall,', 'Prakash Nagar,', 'Narasaraopet'] },
  {
    icon: CrossIcon,
    label: 'To be Solemnized by',
    lines: ['Lt. Col. Gera Thomas Garu,', 'Salvation Army,', 'Divisional Commander, Tenali.'],
  },
  { icon: UtensilsCrossed, label: 'Lunch', strong: true, lines: ['from 12-00 p.m.'] },
];

export default function WeddingSection() {
  return (
    <section id="wedding" className="section section--ivory wedding" aria-labelledby="wedding-title">
      <div className="container">
        <SectionHeading eyebrow="Holy Matrimony" title="The Wedding Ceremony" id="wedding-title" />
        <EventCard
          variant="day"
          panel={{
            weekday: 'Wednesday',
            day: '16',
            monthYear: 'December 2026',
            time: '10:15 AM',
            ornament: <Rings className="event__ornament" />,
          }}
          details={DETAILS}
          mapUrl={WEDDING_VENUE_MAP}
          mapLabel="Get directions to Shubham Function Hall, Narasaraopet (opens Google Maps)"
        />
      </div>
    </section>
  );
}
