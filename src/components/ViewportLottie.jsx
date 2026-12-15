import React, { useEffect, useRef, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

/**
 * Viewport-aware Lottie wrapper that pauses animation frames when off-screen
 * or when the user prefers reduced motion, eliminating off-screen scroll jank.
 */
const ViewportLottie = ({ src, style, className = "" }) => {
  const wrapperRef = useRef(null);
  const [dotLottie, setDotLottie] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!dotLottie) return undefined;

    const syncPlayback = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isVisible && !reduced) {
        dotLottie.play();
      } else {
        dotLottie.pause();
      }
    };

    syncPlayback();
    dotLottie.addEventListener("load", syncPlayback);
    return () => {
      dotLottie.removeEventListener("load", syncPlayback);
    };
  }, [dotLottie, isVisible]);

  return (
    <div ref={wrapperRef} className={className}>
      <DotLottieReact
        src={src}
        loop
        autoplay={false}
        renderConfig={{ freezeOnOffscreen: true, autoResize: true }}
        dotLottieRefCallback={setDotLottie}
        style={style}
      />
    </div>
  );
};

export default ViewportLottie;
