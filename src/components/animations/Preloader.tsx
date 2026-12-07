import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPANY_CONFIG } from '@/data/company';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);
  const [progress, setProgress] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070e] px-6"
          aria-label="Loading Technew Dynamics"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/40 bg-[#050814] shadow-[0_0_50px_-10px_rgba(34,211,238,0.55)]"
            >
              {!imgFailed ? (
                <img
                  src={COMPANY_CONFIG.logoPath}
                  alt={`${COMPANY_CONFIG.name} logo`}
                  className="h-full w-full object-contain"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <span className="font-display text-2xl font-bold tracking-widest bg-gradient-to-br from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                  {COMPANY_CONFIG.monogram}
                </span>
              )}
            </motion.div>

            <p className="mt-6 font-display text-sm tracking-[0.28em] uppercase text-white">
              {COMPANY_CONFIG.name}
            </p>
            <p className="mt-1.5 font-mono-tech text-[10px] tracking-[0.24em] text-slate-400 uppercase">
              {COMPANY_CONFIG.tagline}
            </p>

            <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-slate-800/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-amber-400 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-2 font-mono-tech text-[11px] text-slate-500">
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
