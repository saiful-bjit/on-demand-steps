import { useState } from "react";
import Card from "./Card";
import CheckList from "./CheckList";

const initialSteps = [
  { id: 1, name: "Search in Team Center", checked: false },
  { id: 2, name: "Collect metadata from SAP, Vault, Aton, etc.", checked: false },
];

export default function Investigate() {
  const [steps, setSteps] = useState(initialSteps);

  const toggle = (id) =>
    setSteps((prev) => prev.map((step) => (step.id === id ? { ...step, checked: !step.checked } : step)));

  return (
    <Card>
      <h2 className="h3 border-b-dashed pb-2">Investigate & Collect Metadata from Sources</h2>
      <CheckList items={steps} onToggle={toggle} />
    </Card>
  );
}
