import { useState,useEffect } from "react"

const API_URL = "http://localhost:5000/todos"

const Todo = ()=> {
      const [tasks,setTasks] = useState([])
      const [newTask,setNewTask] = useState("")
      const [editId, setEditId] = useState("")
      const [editText, setEditText] = useState("")
    
      useEffect(()=>{fetchTodos();console.log("useEffect Triggered")},[])
    
      const fetchTodos = async ()=> {
        const res = await fetch(API_URL)
        const data = await res.json()
        console.log("data=>",data)
        setTasks(data)
      }
    
      const handleAdd = async ()=> {
        if(!newTask.trim()) return
        const added = await fetch(API_URL,{
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({title: newTask})
        })
        console.log('added=>', added)
        console.log("parses=>",JSON.stringify(added))
        const res = await added.json()
        console.log("res=>",res)
        setTasks([...tasks,res])
        setNewTask("")
      }
    
      const handleEdit = (id,currentTitle)=> {
         setEditId(id)
         setEditText(currentTitle)
      }
    
      const handleUpdate = async(id)=> {
        const res = await fetch(`${API_URL}/${id}`,{
          method: "PATCH",
          headers: {"Content-Type":"application/json"},
          body: JSON.stringify({title: editText})
        })
        const updated = await res.json()
        console.log("updated=>",updated)
        setTasks(tasks.map((task)=> (task.id === id ? updated : task) ))
        setEditId(null)
        setEditText("")
      }
    
      const handleDelete = async (id)=> {
        await fetch(`${API_URL}/${id}`,{
          method: "DELETE",
        })
        setTasks(tasks.filter((task)=> task.id!==id))
      }
      return (
        <div style={styles.container}>
          <div>
            <input type="text" 
            style={styles.input}
            placeholder="Add new task"
            value={newTask}
            onChange={(e)=>setNewTask(e.target.value)}
            />
            <button style={styles.button} onClick={handleAdd}>Add Task</button>
          </div>
    
          <div style={styles.addRow}>
            <ul style={styles.list}>
            {tasks.map((val, _idx)=>(
              <li key={val.id} style={styles.listItem}>
                {editId===val.id ? (
              <>
                <input type="text"
                value={editText}
                onChange={(e)=>setEditText(e.target.value)} />
                <button onClick={()=>handleUpdate(val.id)}>save</button>
              </>
                ) : (
                  <>
                    {val.title}
                    <button style={styles.buttonSmall} onClick={()=>handleEdit(val.id, val.title)}>Edit</button>
                    <button style={{...styles.buttonSmall, backgroundColor: "e74c3c"}} onClick={()=>handleDelete(val.id)}>Delete</button>
                    
                  </>
                )}
             
              </li>
             ))}
             </ul>
          </div>
        </div>
      );
}

const styles= {
  container: {
    maxWidth:"400px",
    margin: "0",
    padding: "0.5rem",
    background: "#f8f8f8",
    borderRadius: "8px",
    boxShadow: "0 0 8px rgba(0,0,0,0.1)",
    fontFamily: "sans-serif",
  },
  addRow: {
    display: "flex",
    marginBottom: "1rem",
    gap: "0.5rem",
  },
  input: {
    flex: 1,
    padding: "0.5rem",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "0.5rem 1rem",
    background: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    padding: "0.5rem",
    marginBottom: "0.5rem",
    borderRadius: "4px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  buttonSmall: {
    marginLeft: "0.5rem",
    padding: "0.3rem 0.5rem",
    fontSize: "0.8rem",
    background: "#2ecc71",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  }
}

export default Todo