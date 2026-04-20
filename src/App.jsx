import { useState } from "react";
import { useEffect } from "react";
import "./App.css";
import Note from "./components/Note.jsx";
import CreateArea from "./components/CreateArea";
 function App(){
  const[selectedNote,setSelectedNote]=useState(null);
  const [notes, setnotes] = useState(() => {
  const savedNotes = localStorage.getItem("notes");
  return savedNotes ? JSON.parse(savedNotes) : [];
});
  
  const[isOpen,setIsOpen]=useState(false);
  useEffect(() => {
  localStorage.setItem("notes", JSON.stringify(notes));
}, [notes]);
  function addNote(note){
    const newNote={
      title:note.title,
      content:note.content,
      id:crypto.randomUUID(),
      date:new Date()
    };
    setnotes(prevnotes=>[...prevnotes,newNote]);
  }
  function deleteNote(id){
    setnotes(prev=>prev.filter(notes=>notes.id!==id));
  }
  function selectNote(id) {
  const foundNote = notes.find(note => note.id === id);
  setSelectedNote(foundNote);
}
function updateNote(updatedNote) {
  setnotes(prevNotes => prevNotes.map(note => note.id === updatedNote.id ? updatedNote : note));
  setSelectedNote(updatedNote);
}
return (
  <div>

    <button onClick={() => setIsOpen(true)}>
      +
    </button>
   {isOpen && <CreateArea addNote={addNote} setIsOpen={setIsOpen}/>}
   <div className="notes-grid">
  {notes.map(note => (
    <Note
      key={note.id}
      id={note.id}
      title={note.title}
      content={note.content}
      date={note.date}
      onDelete={deleteNote}
      onSelect={selectNote}
      onUpdate={updateNote}
    />
  ))}
</div>
   {selectedNote && (
  <div className="modal">
    <div className="modal-content">

      <input
        value={selectedNote.title}
        onChange={(e) =>
          setSelectedNote(prev => ({ ...prev, title: e.target.value }))
        }
      />

      <textarea
        value={selectedNote.content}
        onChange={(e) =>
          setSelectedNote(prev => ({ ...prev, content: e.target.value }))
        }
      />

      <button onClick={() => {
        updateNote(selectedNote);
        setSelectedNote(null); // CLOSE
      }}>
        Save
      </button>

    </div>
  </div>
)}
  </div>
);}

export default App;