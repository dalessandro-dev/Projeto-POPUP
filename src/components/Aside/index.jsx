import logo from "./../../assets/logo.svg";
import styles from "./aside.module.css";

export function Aside() {
  return (
    <aside className={styles.aside}>
      <img src={logo} alt="logo" />
      <footer className={styles.footer}>Projeto Desenvolvido Por Dalessandro-Dev</footer>
    </aside>
  );
}
