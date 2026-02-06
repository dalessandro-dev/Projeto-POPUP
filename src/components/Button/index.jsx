import { IconCurrency } from "../Icons";

export function Button(props) {
  return (
    <button
      className="w-57 h-10 flex items-center justify-center cursor-pointer rounded-3xl hover:opacity-70 text-neutral-text border-2 gap-2 border-neutral-text"
      {...props}
    >
        <IconCurrency />
      {props.children}
    </button>
  );
}
