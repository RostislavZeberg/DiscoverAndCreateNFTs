// DiscoverAndCreateNFTs\src\components\MainBottom\MainBottom.tsx
import image from '../../assets/main-bottom.jpg'
import styles from './mainBottom.module.scss'

export const MainBottom = () => {
  return (
    <div className="container">
      <div className={styles.mainBottom}>
        <div className={styles.content}>
          <h2 className={styles.content__title}>Create and Sell NFTs</h2>
          <p className={styles.content__desc}>World’s Largest NFT Place</p>
          <div className={styles.content__btn}>
            <button className='btn-white'>Explore More</button>
            <button className='btn-white'>Sell Artwork</button>
          </div>
        </div>
        <img
          src={image}
          className={styles.mainBottom__img}
          alt="Picture"
        />
      </div>
    </div>
  )
}