import { Cross, Rings, RingsDivider } from './Ornaments.jsx';
import { STORY, PORTRAITS } from '../data/story.js';

// Image paths in data/story.js are relative to the site root; BASE_URL keeps
// them working under the GitHub Pages sub-path and when opened from disk.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

function Portrait({ portrait, delay }) {
  return (
    <figure className={`portrait portrait--${portrait.key}`} data-reveal style={{ '--d': delay }}>
      <div className="portrait__frame">
        <div className="portrait__media">
          <Cross className="portrait__cross" size={14} strokeWidth={0.8} />
          <div className="portrait__photo">
            <img
              src={asset(portrait.src)}
              alt={portrait.alt}
              width="400"
              height="600"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
      <figcaption className="portrait__caption">
        <span className="portrait__role">{portrait.role}</span>
        <span className="portrait__name">{portrait.name}</span>
      </figcaption>
    </figure>
  );
}

export default function OurStorySection() {
  const [bride, groom] = PORTRAITS;

  return (
    <section id="our-story" className="section story" aria-labelledby="story-title">
      <div className="container">
        <header className="heading story__heading">
          <h2 className="heading__title" id="story-title" data-reveal>
            {STORY.title}
          </h2>
          <p className="story__subtitle" data-reveal style={{ '--d': '0.15s' }}>
            {STORY.subtitle}
          </p>
          <div className="story__ornament" data-reveal style={{ '--d': '0.3s' }}>
            <RingsDivider />
          </div>
        </header>

        <p className="story__lead" data-reveal style={{ '--d': '0.1s' }}>
          {STORY.lead}
        </p>

        <div className="story__couple">
          <Portrait portrait={bride} delay="0.1s" />

          <div className="story__link" data-reveal style={{ '--d': '0.3s' }} aria-hidden="true">
            <span className="story__link-line" />
            <Rings className="story__link-rings" />
            <span className="story__link-amp">&amp;</span>
            <span className="story__link-line" />
          </div>

          <Portrait portrait={groom} delay="0.25s" />
        </div>

        <div className="story__body">
          {STORY.paragraphs.map((text, i) => (
            <p key={i} className="story__text" data-reveal style={{ '--d': `${0.05 + i * 0.05}s` }}>
              {text}
            </p>
          ))}

          <blockquote className="story__verse" data-reveal style={{ '--d': '0.1s' }}>
            <Cross className="story__verse-cross" size={22} />
            <p>&ldquo;{STORY.verse.text}&rdquo;</p>
            <cite>{STORY.verse.cite}</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
