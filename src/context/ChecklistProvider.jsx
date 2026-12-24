import { useEffect, useState } from "react";
import { createChecklist, parseNames, toggleNode } from "../data/checklist";
import { ChecklistContext } from "./ChecklistContext";

const STORAGE_KEY = "checklist";

const loadChecklist = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.sections) return saved;
  } catch {
    // Unreadable storage: start with an empty checklist.
  }
  return createChecklist();
};

export default function ChecklistProvider({ children }) {
  const [checklist, setChecklist] = useState(loadChecklist);

  useEffect(() => {
    try {
      const data = JSON.stringify(checklist);
      // An untouched checklist has nothing worth keeping.
      if (data === JSON.stringify(createChecklist())) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, data);
    } catch {
      // Storage full or blocked: the checklist still works until refresh.
    }
  }, [checklist]);

  // Replaces the current checklist. Returns false when no names were given.
  const generate = (items, documents) => {
    const itemNames = parseNames(items);
    const documentNames = parseNames(documents);
    if (!itemNames.length && !documentNames.length) return false;
    setChecklist(createChecklist(itemNames, documentNames));
    return true;
  };

  const toggle = (section, id, childId) =>
    setChecklist((prev) => ({
      ...prev,
      sections: { ...prev.sections, [section]: toggleNode(prev.sections[section], id, childId) },
    }));

  // Resets every section, which also removes the saved data.
  const clear = () => setChecklist(createChecklist());

  return (
    <ChecklistContext value={{ sections: checklist.sections, generate, toggle, clear }}>{children}</ChecklistContext>
  );
}
