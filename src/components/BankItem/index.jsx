import { IconBank } from "../Icons";
import styles from "./bank-item.module.css";

export function BankItem({ item }) {
  const formater = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className={styles.container}>
      <div className={styles["bank-name-div"]}>
        <IconBank />
        <p>{item.bank}</p>
      </div>

      <div className={styles["bank-balance-div"]}>
        <p className={styles.balance}>Saldo</p>
        <p>{formater.format(item.balance)}</p>
      </div>
    </div>
  );
}
