import { useState } from "react";
import Card from "./Card";
import CheckList from "./CheckList";

const initialSteps = [{ id: 1, name: "Establish link between item and document (if required)", checked: false }];

export default function ItemDocumentLinker() {
  const [steps, setSteps] = useState(initialSteps);

  const toggle = (id) =>
    setSteps((prev) => prev.map((step) => (step.id === id ? { ...step, checked: !step.checked } : step)));

  return (
    <Card>
      <h2 className="h3 border-b-dashed pb-2">Link Items & Documents</h2>
      <CheckList items={steps} onToggle={toggle} />
    </Card>
  );
}
