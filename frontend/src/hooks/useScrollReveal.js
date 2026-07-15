/**
 * Shared Framer Motion variants for scroll-reveal / fade-in animations.
 * Import into any component: const { container, item } = useScrollReveal();
 */
export function useScrollReveal() {
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.05 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return { container, item, fadeIn };
}

export const viewportOnce = { once: true, amount: 0.05 };
