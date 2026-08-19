import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChanging(){
    console.log('a is changing');
    
  }
  function bChanging(){
    console.log('b is changing');
    
  }

  useEffect(()=>{
    aChanging();
    
  },[a])
  useEffect(()=>{
    bChanging();
  })


  return (
    <div>
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button onClick={()=>{
         setA(a+1)
      }
      }>Click A</button>
      <button onClick={()=>{
        setB(b-1)
      }}>Click B</button>
    </div>
  )
}

export default App