import useChecklist from "../hooks/useChecklist";
import Card from "./Card";
import CheckList from "./CheckList";

export default function CreateItems() {
  const { sections, toggle } = useChecklist();
  const items = sections.items;

  return (
    <Card title="Create Item in Team Center">
      {items.length === 0 && <p className="text-placeholder">Generate a checklist to see entries here.</p>}
      <ul className="text-xl flex flex-col gap-2">
        {items.map((item, idx) => (
          <li key={item.id} className="flex flex-col gap-1">
            <div
              className={`flex items-center gap-2 px-2 py-1 rounded-sm ${item.checked ? "bg-brand-container text-brand-container" : "bg-secondary text-secondary"}`}>
              <span>{idx + 1}.</span>
              {item.name}
              {item.checked && <span className="text-sm bg-success rounded-sm px-2 text-success">{item.status}</span>}
            </div>
            <div className="ml-10">
              <CheckList items={item.children} onToggle={(childId) => toggle("items", item.id, childId)} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
