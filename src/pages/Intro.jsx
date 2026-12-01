import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Particles from '../components/Particles.jsx';
import { Fade, Letters } from '../components/Reveal.jsx';

export default function Intro() {
  const go = useNavigate();
  return (
    <section className="scene intro">
      <div className="halo" aria-hidden="true" />
      <div className="beam" aria-hidden="true" />
      <Particles count={45} />
      <Fade as="p" className="eyebrow" delay={0.4}>SOMETHING SPECIAL IS WAITING FOR YOU.</Fade>
      <h1 className="display">
        <Letters text="A DAY FOR SOMEONE SPECIAL." delay={1.3} stagger={0.035} />
      </h1>
      <div className="name-reveal">
        <Letters text="BETU." delay={3.6} stagger={0.22} />
      </div>
      <Fade delay={5} className="cta">
        <button className="btn" onClick={() => go('/birthday')}>
          ENTER YOUR EXPERIENCE <ArrowRight size={16} />
        </button>
      </Fade>
    </section>
  );
}
