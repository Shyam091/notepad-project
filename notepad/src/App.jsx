import { useMemo, useState } from 'react';
import SideBar from './components/SideBar';
import Page from './components/Page';
import './App.css'

function App() {
  const [currNote, setcurrNote] = useState('');
  const [activeNoteKey, setActiveNotKey] = useState(() =>
    crypto.randomUUID()
  );


  const [filteredNotes, setNotes] = useState([

    {
      text: 'new note',
      key: activeNoteKey
    }
  ]);

  function clickHandler(e) {
    e.preventDefault();

    if(currNote === '')
    {
      return ;
    }
    const newKey = crypto.randomUUID();
    setcurrNote('');
    setNotes(
      [
        ...filteredNotes,
        {
          text:'new note',
          key: newKey

        }
      ]
    )


    setActiveNotKey(newKey);

  }

 
  return (
    <>
      <div className="container">
        <SideBar currNote={currNote} setcurrNote={setcurrNote} filteredNotes={filteredNotes} setNotes={setNotes} clickHandler={clickHandler} activeNoteKey={activeNoteKey}  setActiveNotKey ={setActiveNotKey}    />

        <Page currNote={currNote} setcurrNote={setcurrNote} activeNoteKey={activeNoteKey} setNotes={setNotes} />
      </div>

    </>
  )
}

export default App
