import { useState } from "react";
import Card from "./Card";
import CheckList from "./CheckList";

const initialSteps = [
  {
    id: 1,
    name: (
      <>
        Change the Group ID to <strong>Lab Office</strong>
      </>
    ),
    checked: false,
  },
];

export default function GroupIdEditor() {
  const [steps, setSteps] = useState(initialSteps);

  const toggle = (id) =>
    setSteps((prev) => prev.map((step) => (step.id === id ? { ...step, checked: !step.checked } : step)));

  return (
    <Card>
      <h2 className="h3 border-b-dashed pb-2">Update Group ID</h2>
      <CheckList items={steps} onToggle={toggle} />
    </Card>
  );
}
