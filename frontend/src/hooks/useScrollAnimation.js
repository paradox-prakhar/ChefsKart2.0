import { useState, useEffect } from 'react';

const useScrollAnimation = (containerRef, stopAtSelector = 'footer') => {
  const [scrollData, setScrollData] = useState({ fraction: 0, excess: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const element = containerRef?.current || document.documentElement;
      const footer = document.querySelector(stopAtSelector);
      
      const totalHeight = element.scrollHeight;
      const footerHeight = footer ? footer.offsetHeight : 0;
      
      // Calculate the scrollable range until the footer starts
      const animationEndScroll = totalHeight - window.innerHeight - footerHeight;
      const scrollTop = window.scrollY || element.scrollTop;
      
      if (animationEndScroll <= 0) {
        setScrollData({ fraction: 0, excess: 0 });
        return;
      }
      
      let fraction = scrollTop / animationEndScroll;
      let excess = 0;

      if (fraction >= 1) {
        fraction = 1;
        excess = scrollTop - animationEndScroll;
      } else {
        fraction = Math.max(0, fraction);
      }
      
      setScrollData({ fraction, excess });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    const resizeObserver = new ResizeObserver(() => handleScroll());
    if (containerRef?.current) {
      resizeObserver.observe(containerRef.current);
    } else {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
    };
  }, [containerRef, stopAtSelector]);

  return scrollData;
};

export default useScrollAnimation;
