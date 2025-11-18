import "./App.css";
import {RefreshBtn} from "./components/RefreshBtn.jsx";
import NotesList from "./components/NotesList.jsx";
import {AddNoteForm} from "./components/AddNoteForm.jsx";
import {useState} from "react";

const apiUrl = import.meta.env.VITE_API_BASE_URL;


function App() {
  const [notesList, setNotes] = useState([])

  const getNotesList = async () => {
    await fetch(`${apiUrl}/notes`)
      .then(r => r.json())
      .then(data => {
        setNotes(data)
      })
  }

  const deleteNote = async (id) => {
    fetch(`${apiUrl}/notes/${id}`, {
      method: "DELETE",
    })
      .then(() => getNotesList())
      .catch(err => console.error(err));
  }

  const addNote = async (note) => {
    fetch(`${apiUrl}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(note)
    })
      .then(() => getNotesList())
      .catch(err => console.error(err));
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="header-text">Notes</h1>
        <RefreshBtn onClick={getNotesList}/>
      </header>
      <div className="app-body">
        <NotesList notes={notesList} onRefresh={getNotesList} onDelete={deleteNote}/>
        <AddNoteForm onSubmit={addNote}/>
      </div>
    </div>
  );
}

export default App;
