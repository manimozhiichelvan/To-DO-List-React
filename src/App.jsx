import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  
  const[name,setname]=useState("");
  const[names,setnames]=useState([]);

   function addname()
   {
    if(name.trim() !== "")
    {
    setnames((prev)=>[...prev,name]);
    setname("");
    }
   

   }
   function add(event)
   {
    setname(event.target.value);
   }

   function deletef(index)
   {
    setnames((prev)=>prev.filter((_,i)=> i !== index));
   }


  return (
    <>
      <div>
       <input type="text" value={name} onChange={add}/>
       <button onClick={addname} >add</button>
       {names.map((n,index)=> <div key={index}> <h1 >{n}</h1> <button onClick={()=>deletef(index)}> delete</button></div>)}
      </div>
    </>
  )
}

export default App
