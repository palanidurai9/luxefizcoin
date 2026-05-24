import { useEffect, useRef, useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useScrollReveal<T extends HTMLElement = any>(threshold = 0.05) {
  const ref = useRef<T>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | null = null;

    // Hoisted helper functions to completely avoid Temporal Dead Zone (TDZ) ReferenceErrors
    function cleanup() {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    }

    function checkVisibility() {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewHeight = window.innerHeight || document.documentElement.clientHeight;
      
      const elementHeight = rect.height || 100;
      const visibleHeight = Math.min(rect.bottom, viewHeight) - Math.max(rect.top, 0);
      
      // Reveal if it intersects by the threshold, or if its top has scrolled past 95% of the viewport height
      const isVisible = visibleHeight > 0 && (visibleHeight / elementHeight >= threshold || rect.top < viewHeight * 0.95);
      
      if (isVisible) {
        setIsRevealed(true);
        cleanup();
      }
    }

    function handleScroll() {
      checkVisibility();
    }

    // 1. Intersection Observer Setup
    try {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            cleanup();
          }
        },
        { threshold }
      );
      observer.observe(el);
    } catch (e) {
      console.warn("IntersectionObserver failed, using fallback scroll listener:", e);
    }

    // 2. Scroll and Resize Listener Fallback
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Initial check after rendering settles
    const timer = setTimeout(checkVisibility, 150);

    // 3. Safety Fallback: Automatically reveal elements after 1.5 seconds if they haven't been revealed yet.
    // This guarantees the user NEVER sees a blank black screen.
    const safetyTimer = setTimeout(() => {
      setIsRevealed(true);
      cleanup();
    }, 1500);

    return () => {
      cleanup();
      clearTimeout(timer);
      clearTimeout(safetyTimer);
    };
  }, [threshold]);

  return { ref, isRevealed };
}
