import React from 'react'
import { useContext } from 'react'
import { userContext } from './App'

function ChildD  ()  {

   const {userName, setUsername} = useContext(userContext);

  return (
    <div>
    <h1> {userName} </h1>
    <button onClick={() => setUsername("updated name")}>Updated name</button>
    </div>
  )
}

export default ChildD