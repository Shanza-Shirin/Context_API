import React from 'react'
import './App.css'
import { useEffect, useState, createContext } from 'react'
import ChildA from './ChildA'

 export const userContext = createContext(null)

function App () {
  const [userName, setUsername] = useState("Shanza")
  return (
    <userContext.Provider value={{userName,setUsername}}>
    <div>
<ChildA/>
    </div>
    </userContext.Provider>
  );
}

export default App;