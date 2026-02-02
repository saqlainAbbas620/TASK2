import React from 'react'
import { useState } from 'react'
import './app.css'
const App = () => {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])
  const [edit, setEdit] = useState(null)


  const taskHandler = (e)=>{
    setTask(e.target.value)
  }
  const addTaskHandler = ()=>{
    if(task.trim()==="")
      return
    if(tasks.includes(task)){
      alert("This task already exist")
      setTask("")
      setEdit(null)
      return
    }
    if(edit !== null){
      tasks[edit] = task
      setTasks(tasks)
      setEdit(null)
    }else{
      setTasks([...tasks, task])
    }
     setTask("")
    
  }
  const editTaskHandler = (index)=>{
    setTask(tasks[index])
    setEdit(index)
  }
  const deleteTaskHandler = (index)=>{
    const updatedTasks = tasks.filter((_,i)=>i!==index)
    setTasks(updatedTasks)
  }
  return (
    <div className='container'>
       <h1>TODO LIST</h1>
      <div className='sub-container'>
       
      <input type="text" value={task} onChange={taskHandler} />
      <button onClick={addTaskHandler}>{edit===null?"Add":"Update"}</button>
      <div className='list-container'>
        <ul>
          {
            tasks.map((item, index)=>(
              <li key={index}>
                <p>{item}</p>
                <button onClick={()=>editTaskHandler(index)}>Edit</button>
                <button onClick={()=>deleteTaskHandler(index)}>Delete</button>
              </li>
            ))
          }
        </ul>
      </div>
      </div>
    </div>
  )
}

export default App
