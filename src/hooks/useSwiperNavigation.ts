// DiscoverAndCreateNFTs\src\hooks\useSwiperNavigation.ts
import { useRef, useState, useCallback } from 'react';

export const useSwiperNavigation = () => {
  const swiperRef = useRef<any>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handlePrev = useCallback(() => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  }, []);

  const handleNext = useCallback(() => {
    if (swiperRef.current?.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  }, []);

  const updateNavigationState = useCallback((swiper: any) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  }, []);

  const onSlideChange = useCallback((swiper: any) => {
    updateNavigationState(swiper);
  }, [updateNavigationState]);

  const onSwiper = useCallback((swiper: any) => {
    updateNavigationState(swiper);
  }, [updateNavigationState]);

  return {
    swiperRef,
    isBeginning,
    isEnd,
    handlePrev,
    handleNext,
    onSlideChange,
    onSwiper,
  };
};