'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'none';
  duration?: number;
}

export function FadeIn({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = 600,
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.95) {
      setReady(true);
      setVisible(true);
      return;
    }
    setReady(true);
    setVisible(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up'
      ? 'translateY(22px)'
      : direction === 'left'
        ? 'translateX(-18px)'
        : 'none';

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        opacity: ready && !visible ? 0 : 1,
        transform: ready && !visible ? hiddenTransform : 'none',
        transition: ready
          ? `opacity ${duration}ms ease ${delay}ms, transform ${duration}ms ease ${delay}ms`
          : undefined,
      }}
    >
      {children}
    </div>
  );
}
