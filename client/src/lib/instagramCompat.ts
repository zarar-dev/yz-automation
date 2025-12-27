export function isInstagramBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return ua.includes('Instagram') || ua.includes('FBAN') || ua.includes('FBAV');
}

export function getMotionConfig() {
  if (isInstagramBrowser()) {
    return {
      initial: { opacity: 1 },
      animate: { opacity: 1 },
      transition: { duration: 0 },
      whileInView: { opacity: 1 },
      whileHover: {},
    };
  }
  return null;
}
