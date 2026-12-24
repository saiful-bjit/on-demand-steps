import { use } from "react";
import { ChecklistContext } from "../context/ChecklistContext";

export default function useChecklist() {
  const context = use(ChecklistContext);
  if (!context) throw new Error("useChecklist must be used inside ChecklistProvider");
  return context;
}
