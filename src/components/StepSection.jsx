import useChecklist from "../hooks/useChecklist";
import Card from "./Card";
import CheckList from "./CheckList";

export default function StepSection({ section, title, children }) {
  const { sections, toggle } = useChecklist();

  return (
    <Card title={title}>
      <CheckList items={sections[section]} onToggle={(id) => toggle(section, id)} />
      {children}
    </Card>
  );
}
