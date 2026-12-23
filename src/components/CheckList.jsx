import CheckBox from "./CheckBox";

// items: [{ id, name, checked, status? }]
export default function CheckList({ items, onToggle }) {
  return (
    <ul className="text-xl flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-2">
          <CheckBox checked={item.checked} onChange={() => onToggle(item.id)} />
          {item.name}
          {item.status && <span className="text-secondary text-base">{item.status}</span>}
        </li>
      ))}
    </ul>
  );
}
