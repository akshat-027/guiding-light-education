export function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[image:var(--gradient-mesh)]" />
      <div className="absolute inset-0 bg-grid opacity-[0.35]" />
      <div className="blob top-[12%] left-[-10rem] size-[26rem] bg-[var(--peach)] opacity-45" />
      <div className="blob top-[48%] right-[-12rem] size-[30rem] bg-[var(--sky)] opacity-55 [animation-delay:-7s]" />
      <div className="blob bottom-[-6rem] left-[35%] size-[24rem] bg-[var(--coral)] opacity-20 [animation-delay:-13s]" />
    </div>
  );
}