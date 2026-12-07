import { Fragment } from 'react';
import { CalendarDays, Clock, Navigation } from 'lucide-react';

// Shared layout for the ceremony and reception cards: a date panel beside a
// list of details whose text is reproduced exactly, line by line. Details
// marked `strong` (dates and times) are shown in bold.
export default function EventCard({ variant = 'day', panel, details, mapUrl, mapLabel }) {
  return (
    <article className={`event event--${variant}`} data-reveal>
      <aside className="event__panel" aria-label={`${panel.weekday} ${panel.day} ${panel.monthYear}`}>
        <div className="event__panel-frame">
          <CalendarDays className="event__panel-icon" size={22} strokeWidth={1} aria-hidden="true" />
          <p className="event__weekday">{panel.weekday}</p>
          <p className="event__day">{panel.day}</p>
          <p className="event__month">{panel.monthYear}</p>
          <span className="event__panel-rule" aria-hidden="true" />
          <p className="event__time">
            <Clock size={14} strokeWidth={1.25} aria-hidden="true" />
            {panel.time}
          </p>
          {panel.ornament}
        </div>
      </aside>

      <div className="event__body">
        <dl className="event__details">
          {details.map(({ icon: Icon, label, lines, strong }, i) => (
            <div className="detail" key={label} data-reveal style={{ '--d': `${0.08 * i + 0.1}s` }}>
              <span className="detail__icon" aria-hidden="true">
                <Icon />
              </span>
              <div className="detail__text">
                <dt className="detail__label">{label}</dt>
                <dd className={`detail__value${strong ? ' detail__value--strong' : ''}`}>
                  {lines.map((line, j) => (
                    <Fragment key={j}>
                      {j > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="event__actions" data-reveal style={{ '--d': '0.4s' }}>
          <a className="btn btn--solid" href={mapUrl} target="_blank" rel="noopener noreferrer" aria-label={mapLabel}>
            <Navigation size={15} strokeWidth={1.4} aria-hidden="true" />
            Get Directions
          </a>
        </div>
      </div>
    </article>
  );
}
