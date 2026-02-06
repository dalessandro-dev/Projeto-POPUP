import styles from "./card-body-list.module.css";
import { TransactionItem } from "../TransactionItem";
import { Button } from "../Button";
import { IconCurrency, IconWallet } from "../Icons";
import { BankItem } from "../BankItem";

const COMPONENTS = {
  transaction: {
    messageButton: "Adicionar transação",
    component: TransactionItem,
    icon: IconCurrency,
  },
  bank: {
    messageButton: "Adicionar banco",
    component: BankItem,
    icon: IconWallet,
  },
};

export function CardBodyList({ items, type }) {
  const ItemComponent = COMPONENTS[type].component || TransactionItem;
  const messageButton =
    COMPONENTS[type].messageButton || COMPONENTS.transaction.messageButton;
  const Icon = COMPONENTS[type].icon || COMPONENTS.transaction.icon;

  return (
    <div className={styles.container}>
      <ul className={styles.list}>
        {items.map((itemList, index) => (
          <>
            <li key={index} className={styles.item}>
              <ItemComponent item={itemList} />
            </li>
            {items.length - 1 !== index && <hr className={styles.hr} />}
          </>
        ))}
      </ul>

      <Button>
        <Icon />
        {messageButton}
      </Button>
    </div>
  );
}
