import SectionHeading from './SectionHeading.jsx';
import { BibleCross, Corner, Divider } from './Ornaments.jsx';

export default function InvitationSection() {
  return (
    <section id="invitation" className="section section--peach invitation" aria-labelledby="invitation-title">
      <div className="container">
        <SectionHeading eyebrow="With Joy" title="Our Invitation" id="invitation-title" />

        <article className="invite-card" data-reveal style={{ '--d': '0.15s' }}>
          <Corner className="invite-card__corner invite-card__corner--tl" />
          <Corner className="invite-card__corner invite-card__corner--tr" />
          <Corner className="invite-card__corner invite-card__corner--bl" />
          <Corner className="invite-card__corner invite-card__corner--br" />

          <BibleCross className="invite-card__bible" />

          <blockquote className="invite-card__verse" data-reveal style={{ '--d': '0.25s' }}>
            <p>&ldquo;Marriage is honourable in all&rdquo;</p>
            <cite>Heb. 13:4</cite>
          </blockquote>

          <Divider className="invite-card__divider" variant="cross" />

          <p className="invite-card__solicit" data-reveal style={{ '--d': '0.15s' }}>
            Solicit your gracious presence with family &amp; friends on the auspicious occasion of
            the holy matrimony of our daughter
          </p>

          <div className="invite-card__couple">
            <p className="invite-card__name" data-reveal style={{ '--d': '0.1s' }}>
              <small className="invite-card__affix">Chi.Sow.</small> Sowmya{' '}
              <small className="invite-card__affix">MBA.,</small>
            </p>
            <p className="invite-card__with" data-reveal style={{ '--d': '0.2s' }}>
              with
            </p>
            <p className="invite-card__name" data-reveal style={{ '--d': '0.3s' }}>
              <small className="invite-card__affix">Chi.</small> Prabhu Prudhvi Raj{' '}
              <small className="invite-card__affix">MS,</small>
            </p>
            <p className="invite-card__lineage" data-reveal style={{ '--d': '0.4s' }}>
              (Youngest Son of Mr Makke Syam Kumar (Late) - Mrs. Mary R/o. Narasaraopet, Palnadu Dist.)
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
