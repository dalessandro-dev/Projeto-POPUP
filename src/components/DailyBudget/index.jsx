export function DailyBudget({ value }) {
  const formater = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <p className="m-0 text-primary-highlight font-bold leading[125%] text-[39px]">
      {formater.format(value)}
    </p>
  );
}
