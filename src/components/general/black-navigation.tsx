'use client';

import { useBlackNavigation } from '@/store/use-black-navigation';
import { useEffect } from 'react';

export default function BlackNavigation() {
  const { setToBlack, setToWhite } = useBlackNavigation();

  useEffect(() => {
    setToBlack();

    return () => {
      setToWhite();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
