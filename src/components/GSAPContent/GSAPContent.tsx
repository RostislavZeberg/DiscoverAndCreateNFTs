// DiscoverAndCreateNFTs\src\components\GSAPContent\GSAPContent.tsx
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './GSAPContent.module.scss';

export const GSAPContent = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Устанавливаем начальное состояние ДО анимации
    const elements = [
      titleRef.current,
      descRef.current,
      buttonsRef.current,
      statsRef.current
    ].filter(Boolean) as Array<HTMLElement>;

    // Инициализируем начальное состояние
    gsap.set(elements, {
      opacity: 0,
      y: 300,
      willChange: 'transform, opacity'
    });

    gsap.set(lineRef.current, {
      scaleX: 0,
      transformOrigin: "left center",
      willChange: 'transform'
    });

    // Инициализируем блоки статистики
    if (statsRef.current) {
      const blocks = statsRef.current.querySelectorAll(`.${styles.block}`);
      gsap.set(blocks, {
        opacity: 0,
        y: 70,
        willChange: 'transform, opacity'
      });
    }

    // Создаем единый timeline
    const tl = gsap.timeline({
      defaults: {
        ease: "power2.out"
      }
    });

    // Линия
    tl.to(lineRef.current, {
      scaleX: 1,
      duration: 0.4
    });

    // Заголовок
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.5
    }, "-=0.2");

    // Описание
    tl.to(descRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.5
    }, "-=0.3");

    // Кнопки
    tl.to(buttonsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.4
    }, "-=0.3");

    // Контейнер статистики
    tl.to(statsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.3,
      onComplete: () => {
        if (statsRef.current) {
          const blocks = statsRef.current.querySelectorAll(`.${styles.block}`);
          gsap.to(blocks, {
            opacity: 1,
            y: 0,
            duration: 0.2,
            stagger: 0.1,
            ease: "power2.out"
          });
        }
      }
    }, "-=0.6");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className={styles.GSAPContent}>
      <div className={styles.GSAPContent__block}>
        <span ref={lineRef} className={styles.GSAPContent__line}></span>
        <span className={styles.GSAPContent__comment}>OVER 1M CREATORS</span>
      </div>
      <h1 ref={titleRef} className={styles.GSAPContent__title}>Discover And Create NFTs</h1>
      <p ref={descRef} className={styles.GSAPContent__desc}>
        Discover, Create and Sell NFTs On Our NFT Marketplace With Over Thousands Of NFTs And Get a <span>$20 bonus</span>.
      </p>
      <div ref={buttonsRef} className={styles.GSAPContent__btn}>
        <button className='btn-black'>EXPLORE MORE</button>
        <button className='btn-black'>CREATE NFT</button>
      </div>
      <div ref={statsRef} className={styles.GSAPContent__stat}>
        <div className={styles.block}>
          <span className={styles.block__count}>430K+</span>
          <span className={styles.block__desc}>Art Works</span>
        </div>
        <div className={styles.block}>
          <span className={styles.block__count}>159K+</span>
          <span className={styles.block__desc}>Creators</span>
        </div>
        <div className={styles.block}>
          <span className={styles.block__count}>87K+</span>
          <span className={styles.block__desc}>Collections</span>
        </div>
      </div>
    </div>
  );
};