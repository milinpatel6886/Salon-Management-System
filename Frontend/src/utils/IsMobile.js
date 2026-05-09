/**
 * Mobile device detection utilities
 */

/**
 * Check if device is mobile
 * @returns {boolean} True if device is mobile
 */
export const isMobileDevice = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

/**
 * Check if device is tablet
 * @returns {boolean} True if device is tablet
 */
export const isTablet = () => {
  return /iPad|Android(?!.*Mobi)/i.test(navigator.userAgent);
};

/**
 * Get device type
 * @returns {string} 'mobile' | 'tablet' | 'desktop'
 */
export const getDeviceType = () => {
  if (isTablet()) return 'tablet';
  if (isMobileDevice()) return 'mobile';
  return 'desktop';
};

/**
 * Check if window width is mobile breakpoint
 * @param {number} breakpoint - Breakpoint in pixels (default: 768)
 * @returns {boolean}
 */
export const isMobileViewport = (breakpoint = 768) => {
  return window.innerWidth < breakpoint;
};

/**
 * Hook for React to track mobile viewport
 * @deprecated Use CSS media queries or Tailwind CSS instead
 */
export const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = React.useState(
    isMobileViewport(breakpoint)
  );

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(isMobileViewport(breakpoint));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [breakpoint]);

  return isMobile;
};
