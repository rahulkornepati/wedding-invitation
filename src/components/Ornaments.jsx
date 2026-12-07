// Hand-drawn line ornaments used across the site. All inherit `currentColor`.

export function Cross({ className = '', size = 28, strokeWidth = 1 }) {
  return (
    <svg
      className={className}
      width={size * 0.66}
      height={size}
      viewBox="0 0 24 36"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
    >
      <path d="M10.2 1.5h3.6v8.4h8.4v3.6h-8.4v21h-3.6v-21H1.8V9.9h8.4z" strokeLinejoin="round" />
      <path d="M12 4v28M4.5 11.7h15" strokeWidth={strokeWidth * 0.5} opacity="0.55" />
    </svg>
  );
}

export function Divider({ className = '', variant = 'diamond' }) {
  return (
    <svg
      className={`divider ${className}`}
      viewBox="0 0 240 16"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path d="M0 8h96M144 8h96" strokeWidth="0.8" />
      <circle cx="104" cy="8" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="136" cy="8" r="1.4" fill="currentColor" stroke="none" />
      {variant === 'cross' ? (
        <path d="M120 1v14M114.5 5.5h11" strokeWidth="1" />
      ) : (
        <>
          <path d="M120 2.2l5.8 5.8-5.8 5.8-5.8-5.8z" strokeWidth="0.9" />
          <path d="M120 5.4l2.6 2.6-2.6 2.6-2.6-2.6z" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

// Open Bible with a cross and soft rays: minimal line illustration.
export function BibleCross({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 124"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g strokeWidth="0.7" opacity="0.55">
        <path d="M80 8v-6M62 14l-4-4M98 14l4-4M54 30h-6M106 30h6" />
      </g>
      <path d="M77.6 12h4.8v9h9v4.6h-9V44h-4.8V25.6h-9V21h9z" strokeWidth="1" />
      <path
        d="M80 106c-17-9.5-39-11.2-62-7.5V52c23-3.7 45-2 62 7.5 17-9.5 39-11.2 62-7.5v46.5c-23-3.7-45-2-62 7.5z"
        strokeWidth="1.1"
      />
      <path d="M80 59.5V106" strokeWidth="1" />
      <path d="M12 103.5c25-4.2 49-2.4 68 7.6 19-10 43-11.8 68-7.6" strokeWidth="1.1" />
      <g strokeWidth="0.6" opacity="0.6">
        <path d="M28 64c14-1.6 28-.4 42 4.2M28 72c14-1.6 28-.4 42 4.2M28 80c14-1.6 28-.4 42 4.2M28 88c14-1.6 28-.4 42 4.2" />
        <path d="M132 64c-14-1.6-28-.4-42 4.2M132 72c-14-1.6-28-.4-42 4.2M132 80c-14-1.6-28-.4-42 4.2M132 88c-14-1.6-28-.4-42 4.2" />
      </g>
    </svg>
  );
}

// Two interlaced wedding rings.
export function Rings({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 40" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="24" cy="22" r="13" strokeWidth="1.1" />
      <circle cx="40" cy="22" r="13" strokeWidth="1.1" />
      <path d="M24 9l-2.6-3.6h5.2z" strokeWidth="0.9" strokeLinejoin="round" />
    </svg>
  );
}

// Divider with two interlaced rings at its centre. Lines are drawn in with CSS
// (`pathLength="1"`) once the divider scrolls into view.
export function RingsDivider({ className = '' }) {
  return (
    <svg
      className={`divider rings-divider ${className}`}
      viewBox="0 0 260 30"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path className="rings-divider__line" pathLength="1" d="M100 15H6" strokeWidth="0.8" />
      <path className="rings-divider__line" pathLength="1" d="M160 15h94" strokeWidth="0.8" />
      <circle cx="4" cy="15" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="256" cy="15" r="1.4" fill="currentColor" stroke="none" />
      <circle className="rings-divider__ring" pathLength="1" cx="123" cy="16" r="10" strokeWidth="1" />
      <circle className="rings-divider__ring" pathLength="1" cx="137" cy="16" r="10" strokeWidth="1" />
      <path className="rings-divider__gem" d="M123 6l-2.4-3.2h4.8z" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Fine corner flourish for framed cards.
export function Corner({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M2 46V12C2 6.5 6.5 2 12 2h34" strokeWidth="0.9" />
      <path d="M8 46V16c0-4.4 3.6-8 8-8h30" strokeWidth="0.5" opacity="0.6" />
      <circle cx="8" cy="8" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Dotted route ending at a location pin.
export function RouteIllustration({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 220 90" fill="none" stroke="currentColor" aria-hidden="true">
      <path
        d="M6 78c30-4 40-30 74-30s44 24 76 18 34-28 40-38"
        strokeWidth="1"
        strokeDasharray="2 5"
        strokeLinecap="round"
      />
      <circle cx="6" cy="78" r="3" strokeWidth="1" />
      <path
        d="M196 30c-6.6-7.4-10-12.8-10-17a10 10 0 0 1 20 0c0 4.2-3.4 9.6-10 17z"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="196" cy="13" r="3.2" strokeWidth="1" />
    </svg>
  );
}
