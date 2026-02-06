export function TransactionItem({ item }) {
  const valueColor =
    item.value >= 0 ? "text-secondary-income" : "text-secondary-expense";

  const formater = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    signDisplay: "always",
  });

  return (
    <div className="flex justify-between font-[15px] leading-[120%]">
      <div className={`${valueColor} flex flex-col gap-1`}>
        <p className="font-bold">{item.description}</p>
        <p>{formater.format(item.value)}</p>
      </div>
      <p className="text-neutral-text">
        {new Date(item.date).toLocaleDateString()}
      </p>
    </div>
  );
}
