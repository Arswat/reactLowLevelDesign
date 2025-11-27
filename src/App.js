import { useState } from "react";
import Dropdown from "./dropdown";
import Todo from "./todo";
import Modal from "./modal";
import DraggableList from "./dragdrop";
import SearchWithSuggestions from "./searchBar";

function App() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")

  const openModal = ()=> setOpen(true)
  const closeModal = ()=> setOpen(false)
  const handleSave = ()=> {
    console.log("Saving")
    closeModal()
  }
  return (
    <div>
      <>
      <h3>React ToDo  list</h3>
      {/* <Todo /> */}
      </>

      <>
      <h3>React dropdown</h3>
      <Dropdown />
      </>
      
      <>
      <h3>React modal example</h3>
      <button onClick={openModal}>Open Modal</button>
      <Modal isOpen={open} onClose={closeModal}  title="React Modal">
          <p>Please  Enter your name</p>
          <input type="text"
          placeholder="Enter name..."
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={{width:"100%", marginBottom: "1 rem"}}
          />
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <button onClick={closeModal}>Cancel</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </Modal>
      </>

      <>
      <h3>Drag and Drop</h3>
      <DraggableList/>
      </>

      <h3>Search  with suggesstions</h3>
      <SearchWithSuggestions />
    </div>
  );
}

export default App;
