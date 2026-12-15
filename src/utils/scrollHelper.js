import Lenis from '@studio-freight/lenis';

let activeLenis = null;

const EASE_OUT_EXPO = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Returns the active Lenis smooth-scroll instance, if initialized.
 */
export const getLenis = () => activeLenis;

/**
 * Measures the fixed/sticky top bar height (excluding any open mobile drawer).
 */
export const getNavbarHeight = () => {
  const navBar = document.querySelector('[data-navbar-bar]');
  if (navBar) {
    return navBar.getBoundingClientRect().height;
  }
  const navElement = document.querySelector('nav');
  return navElement ? Math.min(navElement.getBoundingClientRect().height, 88) : 72;
};

/**
 * Initializes a single, lifecycle-safe Lenis smooth-scroll engine with
 * proper rAF cancellation, tab-visibility pausing, and reduced-motion support.
 *
 * @returns {() => void} Cleanup function safe for React StrictMode & route transitions
 */
export const initSmoothScroll = () => {
  if (typeof window === 'undefined') return () => {};

  let rafId = null;
  let lenisInstance = null;
  let isPaused = false;

  const stopLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const startLoop = () => {
    if (rafId !== null || !lenisInstance) return;
    const tick = (time) => {
      if (!lenisInstance || isPaused) {
        rafId = null;
        return;
      }
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  };

  const teardownLenis = () => {
    stopLoop();
    if (lenisInstance) {
      lenisInstance.destroy();
      if (activeLenis === lenisInstance) {
        activeLenis = null;
      }
      lenisInstance = null;
    }
  };

  const setupLenis = () => {
    teardownLenis();
    if (prefersReducedMotion()) return;

    lenisInstance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      autoResize: true,
    });

    activeLenis = lenisInstance;
    isPaused = document.hidden;
    if (!isPaused) {
      startLoop();
    }
  };

  const handleVisibilityChange = () => {
    isPaused = document.hidden;
    if (isPaused) {
      stopLoop();
    } else if (lenisInstance) {
      // Reset timestamp so returning to tab doesn't produce a huge delta frame
      lenisInstance.time = performance.now();
      startLoop();
    }
  };

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const handleMotionChange = (event) => {
    if (event.matches) {
      teardownLenis();
    } else {
      setupLenis();
    }
  };

  setupLenis();
  document.addEventListener('visibilitychange', handleVisibilityChange);
  motionQuery.addEventListener?.('change', handleMotionChange);

  return () => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.removeEventListener?.('change', handleMotionChange);
    teardownLenis();
  };
};

/**
 * Forces Lenis to recalculate document scroll limits after dynamic height changes
 * (e.g. accordion toggles, filter switches, or async data loads).
 */
export const refreshSmoothScroll = () => {
  if (activeLenis) {
    activeLenis.resize();
  }
};

/**
 * Smoothly scrolls to a target section by ID, coordinated with Lenis when active
 * and accurately offset below the sticky navbar.
 *
 * @param {string} targetId - The DOM ID of the element to scroll to
 * @param {number} [offset=16] - Additional breathing room in pixels below the navbar
 * @param {object} [options] - Optional overrides ({ immediate, updateHash })
 */
export const scrollToSection = (
  targetId,
  offset = 16,
  { immediate = false, updateHash = true } = {}
) => {
  if (!targetId) return;
  const element = document.getElementById(targetId);
  if (!element) return;

  const navHeight = getNavbarHeight();
  const totalOffset = navHeight + offset;
  const reduced = prefersReducedMotion();

  if (activeLenis && !reduced) {
    activeLenis.resize();
    activeLenis.scrollTo(element, {
      offset: -totalOffset,
      immediate,
      duration: immediate ? 0 : 1.0,
      easing: EASE_OUT_EXPO,
    });
  } else {
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = Math.max(0, elementPosition - totalOffset);
    window.scrollTo({
      top: offsetPosition,
      behavior: immediate || reduced ? 'auto' : 'smooth',
    });
  }

  if (updateHash && window.location.hash !== `#${targetId}`) {
    window.history.replaceState(null, '', `#${targetId}`);
  }
};

/**
 * Smoothly scrolls to the top of the document, coordinated with Lenis when active.
 *
 * @param {object} [options] - Optional overrides ({ immediate, clearHash })
 */
export const scrollToTop = ({ immediate = false, clearHash = false } = {}) => {
  const reduced = prefersReducedMotion();

  if (activeLenis && !reduced) {
    activeLenis.scrollTo(0, {
      immediate,
      duration: immediate ? 0 : 1.0,
      easing: EASE_OUT_EXPO,
    });
  } else {
    window.scrollTo({
      top: 0,
      behavior: immediate || reduced ? 'auto' : 'smooth',
    });
  }

  if (clearHash && window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
};
