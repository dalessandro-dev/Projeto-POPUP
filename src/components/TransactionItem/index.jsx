import styles from "./transaction-item.module.css";

export function TransactionItem({ item }) {
  const dataObj = new Date(item.date);
  const formater = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    signDisplay: "always",
  });

  const itemColorClassName = item.value >= 0 ? styles.income : styles.expense;

  return (
    <div className={styles.container}>
      <div
        className={[styles["purchase-details-div"], itemColorClassName].join(
          " ",
        )}
      >
        <p className={styles.description}>{item.description}</p>
        <p className={styles.value}>
          {formater.format(item.value)}
        </p>
      </div>
      <div className={styles["date-div"]}>
        {new Intl.DateTimeFormat("pt-BR").format(dataObj)}
      </div>
    </div>
  );
}
