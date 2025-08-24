import { useState,useEffect } from 'react'

import './App.css'

function App() {
 const[tasks,setTasks]=useState([]);
  useEffect(()=>{
    const savedTask=JSON.parse(localStorage.getItem("task"));
    if(savedTask&&savedTask.length>0)
    {
      setTasks(savedTask)
    }
    },[])

    useEffect(()=>{
      localStorage.setItem("task",JSON.stringify(tasks))
    },[tasks])


 const[input,setInput]=useState("")
 
 const addTask=()=>{
  if(input.trim()===" ")return;
setTasks([...tasks,input])
setInput(" ")
 }
 const deleteTask=(index)=>{
  const updateTask=tasks.filter((_,i)=>i!==index)
  setTasks(updateTask)
 }

 
 return (
    <>
    
 <div className='container'>
  <h1>To-Do-App</h1>

  <div className='input-section'>
    <input type="text" 
    value={input}
     placeholder='ennter your task'
      onChange={(e)=>setInput(e.target.value)} 
      onKeyDown={(e)=>{
        if(e.key==="Enter"){
          addTask()
        }
      }}
      />
      <button onClick={addTask}>Add Task</button>
  </div>
  <ul>
    {
      tasks.map((task,index)=>(
        <li key={index}>
          {task}
          <button onClick={()=>deleteTask(index)}>Delete</button>
        </li>
      ))
    }
  </ul>

 </div>
    </>
  )
}

export default App
