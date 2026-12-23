export default function Card({ children, className = "", ...props }) {
  return (
    <section className={`bg-surface rounded p-5 flex flex-col gap-3 ${className}`} {...props}>
      {children}
    </section>
  );
}
