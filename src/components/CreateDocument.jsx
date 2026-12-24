import useChecklist from "../hooks/useChecklist";
import Card from "./Card";
import CheckList from "./CheckList";

export default function CreateDocuments() {
  const { sections, toggle } = useChecklist();
  const documents = sections.documents;

  return (
    <Card title="Create Document in Team Center">
      {documents.length === 0 && <p className="text-placeholder">Generate a checklist to see entries here.</p>}
      <ul className="flex flex-col gap-2">
        {documents.map((doc, idx) => (
          <li key={doc.id} className="flex flex-col gap-1">
            <div
              className={`text-xl flex items-center gap-2 px-2 py-1 rounded-sm ${doc.checked ? "bg-brand-container text-brand-container" : "bg-secondary text-secondary"}`}>
              <span>{idx + 1}.</span>
              {doc.name}
              {doc.checked && <span className="text-sm bg-success rounded-sm px-2 text-success">{doc.status}</span>}
            </div>
            <div className="ml-10">
              <CheckList items={doc.children} onToggle={(childId) => toggle("documents", doc.id, childId)} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
