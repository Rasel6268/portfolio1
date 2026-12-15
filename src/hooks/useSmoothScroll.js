import { useEffect } from 'react';
import { initSmoothScroll } from '../utils/scrollHelper';

/**
 * Activates the unified Lenis smooth-scroll controller for the lifetime of the mounted view.
 */
export const useSmoothScroll = () => {
  useEffect(() => {
    const cleanup = initSmoothScroll();
    return cleanup;
  }, []);
};

export default useSmoothScroll;
