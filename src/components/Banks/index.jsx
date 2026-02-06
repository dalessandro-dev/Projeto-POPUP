import { Button } from "../Button";
import { CardBodyList } from "../CardBodyList";

export function Banks({ items }) {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center">
      <CardBodyList items={items} type="bank" />

      <Button>Adicionar banco</Button>
    </div>
  );
}
