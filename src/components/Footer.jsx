import { ArrowUp } from 'lucide-react';
import { Cross } from './Ornaments.jsx';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer__monogram" aria-hidden="true">
        <span>S</span>
        <Cross size={14} />
        <span>P</span>
      </div>
      <p className="footer__names">Sowmya &amp; Prabhu Prudhvi Raj</p>
      <p className="footer__date">16 · 12 · 2026</p>
      <a
        href="#home"
        className="footer__top"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('home');
        }}
      >
        <ArrowUp size={14} strokeWidth={1.4} aria-hidden="true" />
        Back to top
      </a>
    </footer>
  );
}
