import logo from "./../../assets/logo.svg";

export function Aside() {
  return (
    <aside className="bg-neutral-header max-w-70.5 py-20 px-10 flex gap-14 flex-col">
      <img src={logo} alt="logo" />
      <p className="text-neutral-text text-[13px] leading-[120%] text-center">Projeto desenvolvido por Dalessandro-Dev</p>
    </aside>
  );
}
