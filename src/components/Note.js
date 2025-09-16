import React, { useContext, useEffect, useState } from "react";
import NotesContext from "../context/NotesContext";

const useMousePosition = () => {
    const[position, setPosition] = useState({x:0, y:0})
    useEffect(() => {
        console.log("useEffect logs")
        const handleEventListener = (e) => {
            setPosition({x:e.pageX, y:e.pageY})
        }
        document.addEventListener('mousemove', handleEventListener);
        return () => {
            console.log("event removed")
            document.removeEventListener('mousemove', handleEventListener);
        }
    },[])

    return position;
}


const Note = (props) => {
    const {dispatch} = useContext(NotesContext);
    const position = useMousePosition();
    const removeNote = (id) => {
        dispatch({type: "REMOVE_NOTE", id})
    }

    return( 
      <div key = {props.note.id}>
          <h2>{props.note.title}</h2>
          <h3>{props.note.bodyNote}</h3>
          <p>{position.x} - {position.y}</p>
          <button onClick = {() => removeNote(props.note.id)}>x</button>
      </div>
    )
}

export default Note;