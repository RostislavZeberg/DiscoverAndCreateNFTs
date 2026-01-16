// DiscoverAndCreateNFTs\src\components\Header\Header.tsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setIsBurgerOpen } from '../../store/slices/isBurgerOpen';
import logo from '../../assets/logo-header.png';
import type { RootState } from '../../store/store';
import styles from './header.module.scss';

export const Header = () => {
  const isBurgerOpen = useSelector((state: RootState) => state.isBurgerOpen.isBurgerOpen);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isBurgerOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isBurgerOpen]);

  const handleBurgerClick = () => {
    if (isBurgerOpen) {
      dispatch(setIsBurgerOpen(false));
    } else {
      dispatch(setIsBurgerOpen(true));
    }
  };

  const handleCloseMenu = () => {
    dispatch(setIsBurgerOpen(false));
  };

  return (
    <header className={styles.header}>
      <div className={`${styles.header__wrapper} container`}>
        <div className={styles.header__box}>
          <img src={logo} className={styles.header__logo} alt="Logo" />
          <span className={styles['header__logo-title']}>DiveSea</span>
        </div>

        <div className={`${styles.header__block} ${isBurgerOpen ? styles.header__block_active : ''}`}>
          <nav className={styles.nav}>
            <a href="#discover" className={styles.nav__link} onClick={handleCloseMenu}>
              DISCOVER
            </a>
            <a href="#creators" className={styles.nav__link} onClick={handleCloseMenu}>
              CREATORS
            </a>
            <a href="#sell" className={styles.nav__link} onClick={handleCloseMenu}>
              SELL
            </a>
            <a href="#stats" className={styles.nav__link} onClick={handleCloseMenu}>
              STATS
            </a>
            <div className={styles.social}>
              <svg className={styles.social__icon} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M9.95248 0C11.283 0.0473476 12.661 0.0473476 13.9916 0.094689C15.1795 0.14203 16.2724 0.331406 17.3178 0.94687C18.6484 1.75171 19.4562 2.9353 19.7413 4.45029C19.8838 5.34982 19.9314 6.29668 19.9789 7.19622C20.0264 9.18464 19.9789 11.1731 19.9789 13.1615C19.9789 14.2031 19.9314 15.2446 19.5987 16.2388C18.9335 18.1799 17.5554 19.3635 15.5597 19.7422C14.6568 19.9316 13.7064 19.9316 12.8036 19.979C10.8078 20.0263 8.85956 19.979 6.86378 19.979C5.81837 19.979 4.77297 19.9316 3.77508 19.6002C1.82682 18.9374 0.63886 17.5644 0.25871 15.576C0.0686398 14.6765 0.0686398 13.7296 0.0211206 12.8301C-0.0264007 10.8417 0.0211206 8.85324 0.0211206 6.86481C0.0211206 5.82326 0.0686398 4.7817 0.401268 3.78748C1.06653 1.84639 2.44456 0.662814 4.44033 0.284064C5.34319 0.0946952 6.29356 0.0946952 7.19641 0.0473476C8.09926 0 9.00211 0 9.95248 0ZM18.1738 9.80023C18.1263 9.80023 18.1738 9.80023 18.1738 9.80023C18.1263 8.99539 18.1263 8.23789 18.1263 7.43305C18.1263 6.67556 18.0788 5.91806 17.9837 5.16056C17.7937 3.45619 16.7958 2.31995 15.1326 1.98855C14.2773 1.79918 13.3269 1.79918 12.4716 1.79918C10.7609 1.75183 9.09779 1.75183 7.38712 1.79918C6.53179 1.79918 5.67646 1.84651 4.86864 1.98855C3.44309 2.22526 2.4452 3.0301 2.01754 4.45041C1.87498 4.92384 1.82746 5.39728 1.77994 5.87071C1.73242 7.66977 1.73242 9.46882 1.73242 11.2679C1.73242 12.4041 1.77994 13.5877 1.87498 14.724C2.01754 16.4283 3.06294 17.6119 4.77361 17.896C5.62894 18.038 6.53179 18.0853 7.43464 18.0853C9.09779 18.1327 10.7609 18.0853 12.4716 18.0853C13.2319 18.0853 13.9922 18.038 14.7525 17.9433C15.4653 17.896 16.1305 17.6592 16.7007 17.1858C17.6511 16.4283 17.9837 15.4341 18.0313 14.2979C18.1263 12.8775 18.1263 11.3626 18.1738 9.80023Z" />
                <path fillRule="evenodd" clipRule="evenodd" d="M15.0838 9.98941C15.0838 12.83 12.8029 15.1025 9.95183 15.1025C7.10071 15.1025 4.81982 12.83 4.81982 9.94208C4.81982 7.14881 7.14823 4.87634 9.99934 4.87634C12.8029 4.87634 15.0838 7.14881 15.0838 9.98941ZM9.95239 13.3033C11.7581 13.3033 13.2787 11.7883 13.2787 9.98928C13.2787 8.19024 11.7581 6.67525 9.95239 6.67525C8.09916 6.67525 6.62608 8.19024 6.62608 9.98928C6.57857 11.7883 8.09916 13.3033 9.95239 13.3033Z" />
                <path d="M16.4624 4.63916C16.4624 5.30198 15.9399 5.8701 15.2748 5.8701C14.6098 5.8701 14.0397 5.30198 14.0872 4.63916C14.0872 3.97635 14.6098 3.45557 15.2748 3.45557C15.9399 3.45557 16.4624 3.97635 16.4624 4.63916Z" />
              </svg>
              <svg className={styles.social__icon} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M20 12.2599V20H15.6874V12.7684C15.6874 10.9605 15.0944 9.71752 13.5311 9.71752C12.3452 9.71752 11.6444 10.565 11.3209 11.3559C11.2131 11.6384 11.1592 12.0339 11.1592 12.4294V20H6.84666C6.84666 20 6.90057 7.74012 6.84666 6.49719H11.1592V8.41809C11.1592 8.41809 11.1592 8.47458 11.1053 8.47458H11.1592V8.41809C11.7522 7.51414 12.7225 6.1582 15.0405 6.1582C17.8437 6.1582 20 8.1356 20 12.2599ZM2.42582 0C0.970327 0 0 1.01695 0 2.31639C0 3.61581 0.916422 4.63278 2.37191 4.63278H2.42582C3.93522 4.63278 4.85164 3.61582 4.85164 2.31639C4.79774 1.01695 3.88131 0 2.42582 0ZM0.216039 20H4.47471V6.49719H0.216039V20Z" />
              </svg>
              <svg className={styles.social__icon} width="10" height="20" viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M9.62962 10H6.61376V20H2.1164V11.6361V10H0V6.47059H2.1164V4.16667C2.1164 2.54902 2.96297 0 6.61376 0H9.94708V3.43137H7.56614C7.19577 3.43137 6.61376 3.62745 6.61376 4.41177V6.47059H10L9.62962 10Z" />
              </svg>
              <svg className={styles.social__icon} width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M20 2.13295C19.2471 2.49711 18.4941 2.75723 17.6471 2.86127C18.4941 2.28902 19.1529 1.40463 19.4353 0.364162C18.6353 0.884393 17.7412 1.24855 16.8471 1.45664C16.0941 0.572251 15.0118 0 13.8353 0C11.5765 0 9.74117 2.0289 9.74117 4.52601C9.74117 4.89018 9.78823 5.25433 9.83529 5.56648C6.4 5.35838 3.38824 3.58959 1.3647 0.832373C0.988233 1.50867 0.799999 2.28902 0.799999 3.12139C0.799999 4.68209 1.50588 6.08671 2.63529 6.91907C1.97647 6.91907 1.31765 6.71099 0.752939 6.34682V6.39884C0.752939 8.58382 2.16471 10.4566 4.04706 10.8728C3.71764 10.9769 3.34118 11.0289 2.9647 11.0289C2.68235 11.0289 2.44706 10.9769 2.21177 10.9249C2.72941 12.7457 4.2353 14.0462 6.07058 14.0983C4.65882 15.2948 2.91764 16.0231 0.988233 16.0231C0.658823 16.0231 0.329414 16.0231 0 15.9711C1.8353 17.2717 3.95294 18 6.30588 18C13.8824 18 17.9765 11.0809 17.9765 5.09827C17.9765 4.89018 17.9765 4.68209 17.9765 4.52601C18.7765 3.84972 19.4823 3.01734 20 2.13295Z" />
              </svg>
            </div>
          </nav>
          <button className={`${styles.walletButton} btn-black`}>
            CONNECT WALLET
          </button>
        </div>

        <button
          className={`${styles.header__burger} ${isBurgerOpen ? styles.header__burger_active : ''}`}
          onClick={handleBurgerClick}
          aria-label={isBurgerOpen ? "Close menu" : "Open menu"}
        >
          <span className={styles.header__burger_line}></span>
          <span className={styles.header__burger_line}></span>
          <span className={styles.header__burger_line}></span>
        </button>
      </div>
    </header>
  );
};