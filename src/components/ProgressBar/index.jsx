export function ProgressBar({ percent }) {
  return (
    <div className="w-full bg-neutral-background h-10 rounded-xl overflow-hidden">
      <div
        className={`h-full bg-primary-highlight text-neutral-background flex justify-center items-center text-[16px] leading-[120%] transition-all duration-500 ease-in-out`}
        style={{width: `${percent}%`}}
      >
        {percent}%
      </div>
    </div>
  );
}
