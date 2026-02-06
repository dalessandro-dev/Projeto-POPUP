import { BankItem } from "../BankItem";
import { TransactionItem } from "../TransactionItem";

export function CardBodyList({ items, type }) {
  const ITEM_TYPES = {
    transaction: {
      component: TransactionItem,
      class: "",
    },
    bank: {
      component: BankItem,
      class: "",
    },
  };

  const Component = ITEM_TYPES[type].component;
  const componentClass = ITEM_TYPES[type].class;

  return (
    <ul className="w-full">
      {items.map((item, index) => {
        return (
          <>
            <Component key={index} className={componentClass} item={item} />
            {items.length - 1 !== index && <hr className="my-4 border-neutral-header" />}
          </>
        );
      })}
    </ul>
  );
}
