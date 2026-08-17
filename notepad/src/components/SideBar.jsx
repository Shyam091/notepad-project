
import createIcon from "../assets/create.svg";
import searchIcon from "../assets/search.svg";
import removeIcon from "../assets/remove.svg";
import NotesList from "./NotesList";
function SideBar({currNote,setcurrNote,filteredNotes,setNotes,clickHandler,activeNoteKey, setActiveNotKey}) {
    return (
        <>
        
            <div className="left-bar">
                <div className="options-left-bar">
                    <button className="new-note" onClick={(e) => clickHandler(e)}>
                        <img   src={createIcon} alt="new-icon" className="create" />
                    </button>

                    <button className="search-note">
                        <img src={searchIcon} alt="search-icon" className='search' />
                    </button>

                    <button className="delete-note">
                        <img src={removeIcon} alt="remove-icon" className='remove' />
                    </button>
                </div>


                <div className="notes-array">
            
                 {  <NotesList currNote={currNote} setcurrNote={setcurrNote} filteredNotes={filteredNotes} setNotes={setNotes} activeNoteKey={activeNoteKey}
                    setActiveNotKey={setActiveNotKey}
                  />}
            
                </div>


            </div>
        </>
    )
}
export default SideBar;