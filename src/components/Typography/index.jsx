export function Typography({ children, variant }) {
  const TYPE_COMPONENT = {
    body: {
      tag: "p",
      class: "m-0 leading-[120%] text-base",
    },
    h1: {
      tag: "h1",
      class: "font-bold leading-[120%] text-[31px]",
    },
    h2: {
      tag: "h2",
      class: "font-bold leading-[120%] text-[20px]",
    },
  };

  const Component = TYPE_COMPONENT[variant].tag || TYPE_COMPONENT.p.tag;
  const classComponent =
    TYPE_COMPONENT[variant].class || TYPE_COMPONENT.p.class;

  return (
    <Component className={`${classComponent} text-neutral-text`}>
      {children}
    </Component>
  );
}
