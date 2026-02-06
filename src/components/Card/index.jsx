function Card({ children }) {
  return (
    <div className="flex flex-col bg-neutral-surface rounded-3xl w-108.75">
      {children}
    </div>
  );
}

export function CardHeader({ children }) {
  return (
    <div className="bg-neutral-header rounded-t-3xl h-16.75 flex justify-center items-center">
      {children}
    </div>
  );
}

export function CardBody({ children, density = 'normal' }) {
  const paddings = {
    deep: "px-8 py-4",
    normal: "px-4 py-6",
  };

  return (
    <div className={`flex justify-center items-center flex-col grow ${paddings[density]}`}>
      {children}
    </div>
  );
}

Card.Header = CardHeader;
Card.Body = CardBody;

export default Card;
