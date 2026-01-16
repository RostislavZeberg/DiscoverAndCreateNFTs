// DiscoverAndCreateNFTs\src\components\GSAPImage\GSAPImage.tsx
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import image1 from '../../assets/GSAPImage-1.png';
import image2 from '../../assets/GSAPImage-2.jpg';
import arrow from '../../assets/GSAPImage-arrow.png';
import points from '../../assets/GSAPImage-points.png';
import styles from './GSAPImage.module.scss';

export const GSAPImage = () => {
  const GSAPImageRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLImageElement>(null);
  const image2Ref = useRef<HTMLImageElement>(null);
  const arrowRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Устанавливаем начальное состояние ДО анимации
      gsap.set([image1Ref.current, image2Ref.current], {
        x: '100vw', // Используем vw вместо пикселей для стабильности
        opacity: 1,
        willChange: 'transform' // Оптимизация для браузера
      });

      gsap.set(arrowRef.current, {
        opacity: 0,
        willChange: 'opacity'
      });

      // Создаем единый timeline для всех анимаций
      const tl = gsap.timeline({
        defaults: {
          ease: "power2.out",
          duration: 0.8
        }
      });

      // Анимация изображений с небольшим stagger
      tl.to([image1Ref.current, image2Ref.current], {
        x: 0,
        stagger: 0.1
      })
        // Стрелка появляется с небольшим перекрытием
        .to(arrowRef.current, {
          opacity: 1,
          duration: 0.8,
          ease: "sine.out"
        }, "-=0.1"); // Начинается за 0.1с до завершения предыдущей анимации

    }, GSAPImageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.GSAPImage} ref={GSAPImageRef}>
      <img
        src={image1}
        className={styles.GSAPImage__image1}
        loading="lazy"
        decoding="async"
        ref={image1Ref}
        alt="NFT artwork"
      />
      <img
        src={image2}
        className={styles.GSAPImage__image2}
        loading="lazy"
        decoding="async"
        ref={image2Ref}
        alt="NFT collection"
      />
      <img
        src={arrow}
        className={styles.GSAPImage__arrow}
        loading="lazy"
        decoding="async"
        ref={arrowRef}
        alt="Decorative arrow"
      />
      <img
        src={points}
        className={styles.GSAPImage__points}
        loading="lazy"
        decoding="async"
        alt="Decorative points"
      />
    </div>
  )
}