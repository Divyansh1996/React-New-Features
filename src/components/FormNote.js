import React,{useContext, useState} from "react";
import NotesContext from "../context/NotesContext";

const FormNote = () => {
    const [title, setTitle] = useState('');
    const [bodyNote, setBodyNote] = useState('');
    const {dispatch} = useContext(NotesContext);

    const setValue = (e) => {
      setTitle(e.target.value);
    }

    const setBody = (e) => {
        setBodyNote(e.target.value);
    }

    const makeChanges = (e) => {
        e.preventDefault();
        dispatch({type:"ADD_NOTE", notes:{id: Date.now(), title, bodyNote}})
        setTitle('');
        setBodyNote('');
    }

    return (
        <form onSubmit={makeChanges}>
            <input type = "text" placeholder='Input the title' value = {title} onChange={setValue} />
            <textarea value = {bodyNote} placeholder='Input the Body' onChange={setBody}/>
            <button >Add Note</button>
      </form>
    );
}

export default FormNote;