import { useEffect, useRef, useState } from 'react';

const useReveal = (options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  const {
    once = false,
    root = null,
    rootMargin,
    threshold,
  } = options;

  useEffect(() => {
    const observerOptions = {
      root,
      rootMargin,
      threshold,
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (once) observer.unobserve(entry.target);
      } else {
        if (!once) setIsVisible(false);
      }
    }, observerOptions);

    const element = elementRef.current;
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
      observer.disconnect();
    };
  }, [once, root, rootMargin, threshold]);

  return [elementRef, isVisible];
};

export default useReveal;
