import { useState } from "react";
import Card from "./Card";
import CheckList from "./CheckList";

const dataEntryChildren = () => [
  { id: 1, name: "Create the item in Team Center", checked: false },
  { id: 2, name: "Fill in Required Data", checked: false },
];

const initialItems = [
  { id: 1, name: "A1234567", status: "Created", checked: false, children: dataEntryChildren() },
  { id: 2, name: "B1234567", status: "Created", checked: false, children: dataEntryChildren() },
  { id: 3, name: "C1234567", status: "Created", checked: false, children: dataEntryChildren() },
];

export default function CreateItems() {
  const [items, setItems] = useState(initialItems);

  // The parent is checked automatically once every child is checked.
  const toggleChild = (itemId, childId) =>
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const children = item.children.map((c) => (c.id === childId ? { ...c, checked: !c.checked } : c));
        return { ...item, children, checked: children.every((c) => c.checked) };
      }),
    );

  return (
    <Card>
      <h2 className="h3 border-b-dashed pb-2">Create Item in Team Center</h2>
      <ul className="text-xl flex flex-col gap-2">
        {items.map((item, idx) => (
          <li key={item.id} className="flex flex-col gap-1">
            <div
              className={`flex items-center gap-2 px-2 py-1 rounded-sm ${item.checked ? "bg-brand-container text-brand-container" : "bg-secondary text-secondary"}`}
            >
              <span>{idx + 1}.</span>
              {item.name}
              {item.checked && <span className="text-sm bg-success rounded-sm px-2 text-success">{item.status}</span>}
            </div>
            <div className="ml-10">
              <CheckList items={item.children} onToggle={(childId) => toggleChild(item.id, childId)} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
