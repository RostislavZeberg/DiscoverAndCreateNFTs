// DiscoverAndCreateNFTs\src\components\Main\Main.tsx
import { MainBottom } from "../MainBottom/MainBottom";
import { MainGSAP } from "../MainGSAP/MainGSAP";
import { Slider } from "../Slider/Slider";
import styles from './main.module.scss';

export const Main = () => {
  return (
    <main className={styles.main}>
      <MainGSAP />
      <Slider />
      <MainBottom />
    </main>
  )
}