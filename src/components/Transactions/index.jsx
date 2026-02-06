import { Button } from "../Button";
import { CardBodyList } from "../CardBodyList";

export function Transactions({ items }) {
  return (
    <div className="flex flex-col gap-6 w-full items-center">
      <CardBodyList items={items} type="transaction" />;
      <Button>Adicionar transação</Button>
    </div>
  );
}
