import { motion } from 'framer-motion';

const ease = [0.2, 0.7, 0.2, 1];

// Letter-by-letter reveal. Words stay intact so lines wrap cleanly on phones.
export function Letters({ text, delay = 0, stagger = 0.05, className = '' }) {
  let i = 0;
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, w, arr) => (
        <span key={w} aria-hidden="true">
          <span className="word">
          {[...word].map((ch) => {
            const n = i++;
            return (
              <motion.span
                key={n}
                className="ltr"
                initial={{ opacity: 0, y: '0.35em', filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, delay: delay + n * stagger, ease }}
              >
                {ch}
              </motion.span>
            );
          })}
          </span>
          {w < arr.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

export function Fade({ children, delay = 0, y = 14, as = 'div', className = '', ...rest }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.1, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  );
}
