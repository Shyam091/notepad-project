
function Page({currNote, setcurrNote, activeNoteKey, setNotes})
{
    return (
        <>
        <div className="page">
          <textarea onChange={(e) => {
            setcurrNote(e.target.value)
            
            setNotes((prevNotes) => {
              return prevNotes.map((note)=>{
                if(note.key === activeNoteKey)
                {
                  return {
                    text :e.target.value,
                    key:note.key                  }
                }
                else{
                  return note;
                  }
              })
            })

          }} className='notes-area' placeholder="Start typing..." value={currNote} />
        </div>
        </>
    )
}

export default Page;