/**
 * Hook pour cacher la nav au scroll vers le bas
 */

import { useEffect, useRef, useState } from 'react';
import { SCROLL_HIDE_THRESHOLD } from '@/constants';

type UseScrollHideReturn = {
  navVisible: boolean;
};

export function useScrollHide(): UseScrollHideReturn {
  const [navVisible, setNavVisible] = useState(true);
  const previousScrollY = useRef(0);

  useEffect(() => {
    previousScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < previousScrollY.current;

      setNavVisible(scrollingUp || currentScrollY < SCROLL_HIDE_THRESHOLD);
      previousScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { navVisible };
}

