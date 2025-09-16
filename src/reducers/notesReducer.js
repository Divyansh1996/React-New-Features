const notesReducer = (state, action) => {
    switch(action.type){
      case "POPULATE_NOTE":
        return action.notes;
      case "ADD_NOTE":
        return [...state, action.notes];
      case "REMOVE_NOTE":
        return state.filter((note) => note.id !== action.id)
      default:
        return state;
    }
}

export default notesReducer;