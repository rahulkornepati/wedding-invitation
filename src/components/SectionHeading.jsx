import { Divider } from './Ornaments.jsx';

export default function SectionHeading({ eyebrow, title, id, light = false }) {
  return (
    <header className={`heading ${light ? 'heading--light' : ''}`}>
      <p className="heading__eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2 className="heading__title" id={id} data-reveal style={{ '--d': '0.1s' }}>
        {title}
      </h2>
      <div data-reveal style={{ '--d': '0.2s' }}>
        <Divider className="heading__divider" />
      </div>
    </header>
  );
}
