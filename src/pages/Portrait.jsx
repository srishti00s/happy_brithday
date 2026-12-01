import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import DotPortrait from '../components/DotPortrait.jsx';
import { Fade } from '../components/Reveal.jsx';

export default function Portrait() {
  const [run, setRun] = useState(0);
  return (
    <section className="scene portrait">
      <div className="stage">
        <DotPortrait runKey={run} />
      </div>
      <Fade className="portrait-foot" delay={1}>
        <p className="label">EVERY LITTLE DETAIL, JUST LIKE YOU.</p>
        <button className="btn ghost" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw size={15} /> REPLAY
        </button>
        <p className="hint">Move your cursor, or touch the portrait, to scatter the dots.</p>
      </Fade>
    </section>
  );
}
