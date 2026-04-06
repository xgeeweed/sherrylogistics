export const ANIMATIONS = {
  textReveal: {
    from: { y: 40, opacity: 0 },
    to: {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.05,
    },
  },
  cardEntrance: {
    from: { y: 60, opacity: 0 },
    to: {
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.15,
    },
  },
  fadeIn: {
    from: { opacity: 0 },
    to: { opacity: 1, duration: 0.6, ease: 'power2.out' },
  },
  slideUp: {
    from: { y: 80, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
  },
  navReveal: {
    from: { y: -100, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
  },
  scaleIn: {
    from: { scale: 0.95, opacity: 0 },
    to: { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
  },
} as const

export const SCROLL_TRIGGER_DEFAULTS = {
  start: 'top 85%',
  once: true,
} as const
