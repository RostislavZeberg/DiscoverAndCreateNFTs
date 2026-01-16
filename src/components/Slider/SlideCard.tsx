// DiscoverAndCreateNFTs\src\components\Slider\SlideCard.tsx
import type { SlideItem } from '../../types';
import icon from '../../assets/slider-card-icon.svg'
import styles from './slider.module.scss';

export const SlideCard = ({ item }: { item: SlideItem }) => {
  const bid = (Math.random() * 9.5 + 0.5).toFixed(2);

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className={styles.cardImage}
        />
        <div className={styles.timer}>
          {item.timeLeft}
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.name} title={item.name}>{item.name}</h3>
        <div className={styles.contentBlock}>
          <div className={styles.contentInfo}>
            <span className={styles.contentLabel}>Current bid</span>
            <div className={styles.contentAmount}>
              <img
                src={icon}
                alt='icon'
                className={styles.icon}
              />
              <span className={styles.amount}>{bid}</span>
            </div>
          </div>
          <button className='btn-black'>
            PLACE BID
          </button>
        </div>
      </div>
    </div>
  );
};