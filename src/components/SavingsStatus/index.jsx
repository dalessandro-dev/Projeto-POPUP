import { IconSavings } from "../Icons";
import { ProgressBar } from "../ProgressBar";

export function SavingsStatus({ percent }) {
  return (
    <div className="flex flex-col gap-10 w-full items-center">
      <div className="flex items-center gap-2 text-[20px] leading-[125%]">
        <IconSavings />
        <p className="text-secondary-income m-0">Economizar</p>
      </div>

      <ProgressBar percent={percent} />
    </div>
  );
}
