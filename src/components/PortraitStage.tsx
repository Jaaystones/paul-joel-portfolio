import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from 'next-themes';

/**
 * Sticky, full-viewport backdrop that holds the portrait while the page
 * scrolls over it.
 *
 * Light theme: the original photo (white wall) is blended with `multiply`
 * against the stone background and faded from one edge, so it has no frame.
 * Dark theme: multiply would turn the photo near-black, so a cut-out version
 * (background removed) sits on a soft glow instead. It is only requested in
 * dark mode.
 */
const PortraitStage = () => {
  const reduce = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const isDark =
    resolvedTheme === 'dark' ||
    (resolvedTheme === undefined && document.documentElement.classList.contains('dark'));

  const { scrollYProgress } = useScroll();
  // Slow push-in over the whole page scroll.
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-2%']);

  return (
    <div aria-hidden className="stage-bg pointer-events-none sticky top-0 z-0 h-[100dvh] w-full overflow-hidden">
      {isDark && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 45% 60% at 50% 88%, rgba(236,237,231,0.07), transparent 70%)',
          }}
        />
      )}
      <div className="absolute inset-x-0 bottom-0 flex justify-center lg:justify-end">
        <motion.div
          key={isDark ? 'cutout' : 'photo'}
          className={
            isDark
              ? 'portrait-mask-cutout relative aspect-[960/1210] h-[44dvh] sm:h-[54dvh] md:h-[62dvh] lg:h-[100dvh]'
              : 'portrait-mask aspect-[1148/1446] h-[44dvh] mix-blend-multiply sm:h-[54dvh] md:h-[62dvh] lg:h-[100dvh]'
          }
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {isDark && (
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 55% 45% at 58% 38%, rgba(217,67,47,0.10), transparent 70%)',
              }}
            />
          )}
          <motion.img
            src={isDark ? '/paul-portrait-cutout.png' : '/paul-portrait.jpg'}
            alt=""
            width={isDark ? 960 : 1148}
            height={isDark ? 1210 : 1446}
            draggable={false}
            className="relative h-full w-full select-none object-cover object-bottom"
            style={reduce ? undefined : { scale, y, transformOrigin: '50% 70%' }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default PortraitStage;
