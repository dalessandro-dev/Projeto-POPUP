import { IconSavings } from "../Icons";
import { ProgressBar } from "../ProgressBar";
import styles from "./savings-status.module.css";

export function SavingsStatus({ percent }) {
  return (
    <>
      <div className={styles.container}>
        <IconSavings />
        <p className={styles.p}>Economizar</p>
      </div>
    
      <ProgressBar percent={percent} />
    </>
  );
}
