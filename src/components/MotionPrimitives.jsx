import React, { useEffect, useRef, useState } from 'react';

const DIRECTION_STYLES = {
  up: {
    hidden: 'opacity-0 translate-y-6',
    visible: 'opacity-100 translate-y-0',
  },
  down: {
    hidden: 'opacity-0 -translate-y-6',
    visible: 'opacity-100 translate-y-0',
  },
  left: {
    hidden: 'opacity-0 translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  right: {
    hidden: 'opacity-0 -translate-x-6',
    visible: 'opacity-100 translate-x-0',
  },
  scale: {
    hidden: 'opacity-0 scale-95',
    visible: 'opacity-100 scale-100',
  },
};

export const Reveal = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  threshold = 0.12,
  as: Tag = 'div',
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const variant = DIRECTION_STYLES[direction] || DIRECTION_STYLES.up;

  return (
    <Tag
      ref={ref}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all duration-700 will-change-[transform,opacity] ${
        isVisible ? variant.visible : variant.hidden
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

export const CountUpMetric = ({
  end,
  suffix = '',
  prefix = '',
  duration = 1200,
  formatLocale = true,
}) => {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(end);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    let rafId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            observer.unobserve(entry.target);

            const startTime = performance.now();
            const animate = (now) => {
              const progress = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplayValue(Math.round(end * eased));

              if (progress < 1) {
                rafId = requestAnimationFrame(animate);
              } else {
                setDisplayValue(end);
              }
            };
            rafId = requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [end, duration]);

  const formatted = formatLocale ? displayValue.toLocaleString('en-IN') : String(displayValue);

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
