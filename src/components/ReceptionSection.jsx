import { BookOpen, CalendarDays, Clock, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import EventCard from './EventCard.jsx';
import { RouteIllustration } from './Ornaments.jsx';
import { RECEPTION_VENUE_MAP } from '../data/wedding.js';

const DETAILS = [
  { icon: CalendarDays, label: 'Reception', strong: true, lines: ['On Friday 18th', 'December 2026', 'from 7:30 p.m.'] },
  {
    icon: MapPin,
    label: 'Venue',
    lines: ['Hotel Sudarshan Grand,', 'Near Metro Station,', 'RTC X Road,', 'Hyderabad'],
  },
  {
    icon: BookOpen,
    label: 'To be Organised by',
    lines: ['Rev. M. Kranthi Kishore Garu,', 'Rev. V.A. Thomas Garu', 'Satya Suvartha Sangham,'],
  },
  { icon: Clock, label: 'Dinner', strong: true, lines: ['from 8-00 p.m.'] },
];

export default function ReceptionSection() {
  return (
    <section id="reception" className="section section--peach reception" aria-labelledby="reception-title">
      <div className="container">
        <SectionHeading eyebrow="An Evening Celebration" title="The Reception" id="reception-title" />
        <EventCard
          variant="evening"
          panel={{
            weekday: 'Friday',
            day: '18',
            monthYear: 'December 2026',
            time: '7:30 PM',
            ornament: <RouteIllustration className="event__ornament event__ornament--route" />,
          }}
          details={DETAILS}
          mapUrl={RECEPTION_VENUE_MAP}
          mapLabel="Get directions to Hotel Sudarshan Grand, Hyderabad (opens Google Maps)"
        />
      </div>
    </section>
  );
}
