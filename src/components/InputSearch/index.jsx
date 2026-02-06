import styles from "./input-search.module.css";
import { IconSearch } from "../Icons";

export function InputSearch(props) {
  return (
    <div className={styles.container}>
      <IconSearch />
      {<input className={styles["input-search"]} {...props} />}
    </div>
  );
}
