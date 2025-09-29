import { useEffect } from 'react';

const ScrollAnimation = () => {
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          
          // Add directional animations based on data attributes
          if (entry.target.dataset.animation === 'slide-up') {
            entry.target.classList.add('animate-slide-up');
          } else if (entry.target.dataset.animation === 'slide-left') {
            entry.target.classList.add('animate-slide-left');
          } else if (entry.target.dataset.animation === 'slide-right') {
            entry.target.classList.add('animate-slide-right');
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    });

    // Observe all elements with the fade-in-section class
    document.querySelectorAll('.fade-in-section').forEach(element => {
      observer.observe(element);
    });

    // Observe elements with the animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(element => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
};

export default ScrollAnimation;