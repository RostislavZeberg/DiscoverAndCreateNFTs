// DiscoverAndCreateNFTs\src\components\MainGSAP\MainGSAP.tsx
import { GSAPContent } from "../GSAPContent/GSAPContent"
import { GSAPImage } from "../GSAPImage/GSAPImage"
import styles from './mainGSAP.module.scss'

export const MainGSAP = () => {
  return (
    <div className={styles.mainGSAP}>
      <GSAPContent />
      <GSAPImage />
    </div>
  )
}