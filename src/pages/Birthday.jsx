import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Particles from '../components/Particles.jsx';
import { Fade, Letters } from '../components/Reveal.jsx';

export default function Birthday() {
  const go = useNavigate();
  return (
    <section className="scene birthday">
      <div className="rings" aria-hidden="true"><i /><i /><i /></div>
      <Particles count={80} />
      <h1 className="mega">
        <Letters className="mega-top" text="HAPPY BIRTHDAY" delay={0.5} stagger={0.07} />
        <Letters className="mega-name" text="BABY SUAR." delay={1.9} stagger={0.2} />
      </h1>
      <Fade as="p" className="greeting" delay={3.4}>
        Today the whole world gets to celebrate you. May this day feel as warm, as bright and as beautiful as the smile you carry everywhere.
      </Fade>
      <Fade delay={4.2} className="cta">
        <button className="btn" onClick={() => go('/portrait')}>
          SEE YOUR PORTRAIT <ArrowRight size={16} />
        </button>
      </Fade>
    </section>
  );
}
