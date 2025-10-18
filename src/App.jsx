
import { createContext, useState } from 'react'
import './App.css'
import Parent from './component/Parent';
export const Datacontext=createContext();
export const Addcontext=createContext();

function App() {
  const[data,setdata]=useState({course:"mern stack",loaction:"sre",color:"lightblue"});
  const[add,setadd]=useState("avas vikas");
 const data2={data,setdata};

  return (
    <>
     <Datacontext.Provider value={data2}>
      <Addcontext.Provider value={add}>
        <Parent/>
      </Addcontext.Provider>
     </Datacontext.Provider>
    </>
  )
}

export default App
