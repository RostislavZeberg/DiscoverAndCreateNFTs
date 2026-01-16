// DiscoverAndCreateNFTs\src\components\Slider\Slider.tsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation} from 'swiper/modules';
import { SlideCard } from './SlideCard';
import { useSwiperNavigation } from '../../hooks/useSwiperNavigation';
import { useNFTData } from '../../hooks/useNFTData';
import styles from './slider.module.scss';

// Импорт стилей Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/mousewheel';
import { useEffect, useRef } from 'react';

export const Slider = () => {
  const {
    swiperRef,
    isBeginning,
    isEnd,
    handlePrev,
    handleNext,
    onSlideChange,
    onSwiper,
  } = useSwiperNavigation();

  const {
    slides,
    loading,
    error,
    retryFetch,
  } = useNFTData();

  const containerRef = useRef<HTMLDivElement>(null);

  // Кастомный обработчик wheel с passive: true
  useEffect(() => {
    if (!containerRef.current || !swiperRef.current?.swiper) return;

    const handleWheel = (e: WheelEvent) => {
      if (!swiperRef.current?.swiper) return;

      const swiper = swiperRef.current.swiper;
      const isHorizontalScroll = Math.abs(e.deltaX) > Math.abs(e.deltaY);

      // Только для горизонтальной прокрутки
      if (isHorizontalScroll) {
        e.preventDefault();

        if (e.deltaX > 0) {
          swiper.slideNext();
        } else {
          swiper.slidePrev();
        }
      }
    };

    const container = containerRef.current;
    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p className={styles.loadingText}>Loading NFTs from CoinGecko...</p>
      </div>
    );
  }

  if (error && slides.length === 0) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.errorIcon}>⚠️</div>
        <p className={styles.errorText}>{error}</p>
        <button
          className={styles.retryBtn}
          onClick={retryFetch}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={styles.sliderContainer}>
      <h2 className={styles.sliderTitle}>Weekly - Top NFT</h2>

      <Swiper
        ref={swiperRef}
        modules={[Navigation]}
        spaceBetween={32}
        slidesPerView={5}
        centeredSlides={false}
        loop={true}
        mousewheel={{
          forceToAxis: true,
          sensitivity: 1,
          eventsTarget: 'container',
          releaseOnEdges: true,
        }}
        speed={300}
        resistance={true}
        resistanceRatio={0.85}
        onSlideChange={onSlideChange}
        onSwiper={onSwiper}
        breakpoints={{
          1025: {
            spaceBetween: 40,
          },
        }}
        className={styles.swiper}
      >
        {slides.map((item) => (
          <SwiperSlide key={item.id} className={styles.swiperSlide}>
            <SlideCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.navigation}>
        <button
          onClick={handlePrev}
          disabled={isBeginning && !swiperRef.current?.swiper?.params?.loop}
          className={`${styles.prevBtn} ${isBeginning && !swiperRef.current?.swiper?.params?.loop ? styles.disabled : ''}`}
          aria-label="Previous slide"
        >
          <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.90906 0.265207C4.50324 -0.109399 3.87058 -0.0840962 3.49597 0.321722L0.265199 3.82168C-0.0883982 4.20474 -0.0884019 4.79518 0.265192 5.17824L3.49597 8.67828C3.87057 9.08411 4.50323 9.10942 4.90905 8.73481C5.31487 8.36021 5.34018 7.72755 4.96558 7.32173L3.28397 5.49997L13 5.49997C13.5523 5.49997 14 5.05225 14 4.49997C14 3.94768 13.5523 3.49997 13 3.49997L3.284 3.49997L4.96557 1.67829C5.34018 1.27247 5.31487 0.639813 4.90906 0.265207Z"
              fill={isEnd && !swiperRef.current?.swiper?.params?.loop ? "#CCCCCC" : "black"}
            />
          </svg>
        </button>

        <div className={styles.line}></div>

        <button
          onClick={handleNext}
          disabled={isEnd && !swiperRef.current?.swiper?.params?.loop}
          className={`${styles.nextBtn} ${isEnd && !swiperRef.current?.swiper?.params?.loop ? styles.disabled : ''}`}
          aria-label="Next slide"
        >
          <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M9.09094 0.265207C9.49676 -0.109399 10.1294 -0.0840962 10.504 0.321722L13.7348 3.82168C14.0884 4.20474 14.0884 4.79518 13.7348 5.17824L10.504 8.67828C10.1294 9.08411 9.49677 9.10942 9.09095 8.73481C8.68513 8.36021 8.65982 7.72755 9.03442 7.32173L10.716 5.49997L0.999999 5.49997C0.447714 5.49997 -7.64155e-07 5.05225 -7.86799e-07 4.49997C-8.09444e-07 3.94768 0.447714 3.49997 0.999999 3.49997L10.716 3.49997L9.03443 1.67829C8.65982 1.27247 8.68513 0.639813 9.09094 0.265207Z"
              fill={isBeginning && !swiperRef.current?.swiper?.params?.loop ? "#CCCCCC" : "#23262F"}
            />
          </svg>
        </button>
      </div>
    </div>
  );
};