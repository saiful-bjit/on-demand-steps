import CreateDocument from "./components/CreateDocument";
import CreateItem from "./components/CreateItem";
import DocumentItemForm from "./components/DocumentItemForm";
import FlagSelector from "./components/FlagSelector";
import GroupIdEditor from "./components/GroupIdEditor";
import Investigate from "./components/Investigation";
import ItemDocumentLinker from "./components/ItemDocumentLinker";

function App() {
  return (
    <main className="flex flex-col gap-3 p-5">
      <DocumentItemForm />
      <Investigate />
      <CreateItem />
      <CreateDocument />
      <ItemDocumentLinker />
      <GroupIdEditor />
      <FlagSelector />
    </main>
  );
}

export default App;
