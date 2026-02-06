import { IconBank } from "../Icons";

export function BankItem({ item }) {
  const formater = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="text-neutral-text flex justify-between font-[15px] leading-[120%]">
      <div className="flex gap-2 items-center">
        <IconBank />
        <p className="font-bold m-0">{item.bank}</p>
      </div>
      
      <div className="flex flex-col gap-2 min-w-30">
        <p className="font-bold m-0">Saldo</p>
        <p className="m-0">{formater.format(item.balance)}</p>
      </div>
    </div>
  );
}
