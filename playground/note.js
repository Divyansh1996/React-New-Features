const App = () => {
  const [notes, setNote] = useState([]);
  const [title, setTitle] = useState('');
  const [bodyNote, setBodyNote] = useState('');

  useEffect(() => {
    console.log("creation ran");
    if(localStorage.getItem("notes")){
      setNote(JSON.parse(localStorage.getItem("notes")));
    }
  }, [])

  useEffect(() => {
      console.log("update ran");
      localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes]);


  const setValue = (e) => {
      setTitle(e.target.value);
  }

  const makeChanges = (e) => {
    e.preventDefault();
    const newNotes = [...notes,{id: Date.now(), title, bodyNote}];
    setNote(newNotes);
    setTitle('');
    setBodyNote('');
    
  }

  const removeNote = (id) => {
    setNote(notes.filter((note) => note.id !== id))
  }

  const setBody = (e) => {
    setBodyNote(e.target.value);
  }

  return (
    <div>
       <h1>Notes List</h1>
       {notes.length > 0 && notes.map((note) =>(
         <Note key = {note.id} note={note} removeNote={removeNote} />  
      ))}
      <form onSubmit={makeChanges}>
        <input type = "text" placeholder='Input the title' value = {title} onChange={setValue} />
        <textarea value = {bodyNote} placeholder='Input the Body' onChange={setBody}/>
        <button >Add Note</button>
      </form>
    </div>
  )
}