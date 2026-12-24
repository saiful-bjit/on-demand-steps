import { useState } from "react";
import Card from "./Card";
import CheckList from "./CheckList";
import { Icon } from "tavix";

const dataEntryChildren = () => [
  { id: 1, name: "Create the document in Team Center", checked: false },
  { id: 2, name: "Fill in Required Data", checked: false },
  {
    id: 3,
    name: "Upload Related Document File (Ctrl + D)",
    checked: false,
  },
];

const initialDocuments = [
  { id: 1, name: "AB123456", status: "Created", checked: false, children: dataEntryChildren() },
  { id: 2, name: "01234567", status: "Created", checked: false, children: dataEntryChildren() },
  { id: 3, name: "12345670", status: "Created", checked: false, children: dataEntryChildren() },
];

export default function CreateDocuments() {
  const [documents, setDocuments] = useState(initialDocuments);

  // The parent is checked automatically once every child is checked.
  const toggleChild = (documentId, childId) =>
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id !== documentId) return doc;
        const children = doc.children.map((c) => (c.id === childId ? { ...c, checked: !c.checked } : c));
        return { ...doc, children, checked: children.every((c) => c.checked) };
      }),
    );

  return (
    <Card>
      <h2 className="h3 border-b-dashed pb-2">Create Document in Team Center</h2>
      <ul className="text-xl flex flex-col gap-2">
        {documents.map((doc, idx) => (
          <li key={doc.id} className="flex flex-col gap-1">
            <div
              className={`flex items-center gap-2 px-2 py-1 rounded-sm ${doc.checked ? "bg-brand-container text-brand-container" : "bg-secondary text-secondary"}`}
            >
              <span>{idx + 1}.</span>
              {doc.name}
              {doc.checked && <span className="text-sm bg-success rounded-sm px-2 text-success">{doc.status}</span>}
            </div>
            <div className="ml-10">
              <CheckList items={doc.children} onToggle={(childId) => toggleChild(doc.id, childId)} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
