export default function Card({ title, children, className = "", ...props }) {
  return (
    <section className={`bg-surface rounded p-5 flex flex-col gap-3 ${className}`} {...props}>
      {title && <h2 className="h3 border-b-dashed pb-2">{title}</h2>}
      {children}
    </section>
  );
}
