import { IconSearch } from "../Icons";

export function SearchInput(props) {
  return (
    <div className="w-full h-14 bg-neutral-header rounded-lg flex items-center pl-4 gap-4">
      <IconSearch />
      <input type="text" className="w-full h-full rounded-lg text-neutral-text p-4 flex items-center text-2xl leading-[125%]" {...props}/>
    </div>
  );
}
