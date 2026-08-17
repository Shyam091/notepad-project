
function NotesList({currNote,setcurrNote,filteredNotes,setNotes, activeNoteKey, setActiveNotKey})
{
    return(
        <>
            <div className="notes-list">
                {
                    filteredNotes.map((note)=>{
                        return (
                        <div key={note.key}  className="note-in-list" onClick={()=>{
                            setActiveNotKey(note.key)
                            setcurrNote(note.text)
                        }}>
                            {note.text}
                        </div>
                        )
                    })
                }

            </div>
            {/* <h4>77</h4> */}
        </>
    )
}
export default NotesList;