import styles from "./progress-bar.module.css";

export function ProgressBar({ percent }) {
  return (
    <div className={styles.container}>
      <div className={styles["whole-bar"]}>
        <div className={styles["filled-bar"]} style={{ width: `${percent}%` }}>
          {percent}%
        </div>
      </div>
    </div>
  );
}
