import CreateDocument from "./components/CreateDocument";
import CreateItem from "./components/CreateItem";
import DocumentItemForm from "./components/DocumentItemForm";
import FlagSelector from "./components/FlagSelector";
import GroupIdEditor from "./components/GroupIdEditor";
import Investigate from "./components/Investigation";
import ItemDocumentLinker from "./components/ItemDocumentLinker";
import ChecklistProvider from "./context/ChecklistProvider";

function App() {
  return (
    <ChecklistProvider>
      <main className="flex flex-col gap-3 p-5">
        <DocumentItemForm />
        <Investigate />
        <CreateItem />
        <CreateDocument />
        <ItemDocumentLinker />
        <GroupIdEditor />
        <FlagSelector />
      </main>
    </ChecklistProvider>
  );
}

export default App;
