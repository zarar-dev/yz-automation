export function isInstagramBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return ua.includes('Instagram') || ua.includes('FBAN') || ua.includes('FBAV');
}

export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua);
}

export function shouldReduceMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return isInstagramBrowser() || isMobileDevice() || 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
