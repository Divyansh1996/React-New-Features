import React, {useEffect, useReducer} from "react";
import NoteList from "./NoteList";
import notesReducer from "../reducers/notesReducer";
import FormNote from "./FormNote";
import NotesContext from "../context/NotesContext";

const NoteApp = () => {
  const [notes, dispatch] = useReducer(notesReducer, []);
 

  useEffect(() => {
    if(localStorage.getItem("notes")){
      dispatch({type: "POPULATE_NOTE", notes: JSON.parse(localStorage.getItem("notes"))})
    }
  }, [])

  useEffect(() => {
      localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes]);
  

  return (
    <NotesContext.Provider value={{notes, dispatch}}>
      <NoteList />
      <FormNote />
    </NotesContext.Provider>
  )
}

export default NoteApp