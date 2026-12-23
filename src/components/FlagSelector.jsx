import { useState } from "react";
import Card from "./Card";
import CheckList from "./CheckList";
import { Icon } from "tavix";

const initialSteps = [
  {
    id: 1,
    name: "Set the appropriate flag",
    checked: false,
  },
];

const flags = [
  {
    id: 1,
    name: "Checker Flag",
    command: "ADM SET FLAG",
    note: "Getting ready for S4.",
  },
  {
    id: 2,
    name: "Green Flag",
    command: "ADM Set Released",
    note: "No S4 found, only TC available.",
  },
  { id: 3, name: "Unflag", command: "ADM Unrelease Process", note: "" },
];

function FlagList() {
  return (
    <ul className="flex flex-col gap-1 border-t pt-2">
      {flags.map((flag) => (
        <li key={flag.id} className="flex items-center gap-1 border-b-dashed pb-1">
          <span>{flag.name}</span>
          <Icon name="arrow-right" />
          <span>{flag.command}</span>
          {flag.note && (
            <>
              <Icon name="arrow-right" />
              <span className="text-placeholder">{flag.note}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function FlagSelector() {
  const [steps, setSteps] = useState(initialSteps);

  const toggle = (id) =>
    setSteps((prev) => prev.map((step) => (step.id === id ? { ...step, checked: !step.checked } : step)));

  return (
    <Card>
      <h2 className="h3 border-b-dashed pb-2">Set Flag</h2>
      <CheckList items={steps} onToggle={toggle} />
      <p className="flex items-center gap-1">
        Press
        <span className="bg-secondary px-2 py-1 rounded-sm font-bold">Ctrl + P</span>
        to open flag modal
      </p>
      <FlagList />
    </Card>
  );
}
