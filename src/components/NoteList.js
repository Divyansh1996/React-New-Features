import React,{useContext} from "react";
import Note from "./Note";
import NotesContext from "../context/NotesContext";
const NoteList = () => {
    const { notes } = useContext(NotesContext);
    return (
    <div>
        <h1>Notes List</h1>
        {notes.map((note) => (
            <Note key = {note.id} note={note} />  
        ))}
    </div>)
}

export {NoteList as default};