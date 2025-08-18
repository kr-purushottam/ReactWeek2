import { useContext, useState } from "react"
import { ThemeContext } from "../Context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

export default function TodoList() {
  const{user} = useContext(AuthContext)
  const{theme} = useContext(ThemeContext)

  const[taskList, setTaskList] = useState([]);
  const[taskToBeDone, setTaskToBeDone] = useState("");

  const canAdd = !!user;

  const backgroundTheme = (theme === "light") 
    ? { background: "#fff", color: "#111", border: "1px solid #ddd", padding: 12, borderRadius: 8 }
    : { background: "#222", color: "#eee", border: "1px solid #444", padding: 12, borderRadius: 8 };

  let handleTask = (event) => {
      setTaskToBeDone(event.target.value);
  }

  let handleSubmit = (event) => {
    event.preventDefault();

    if(taskToBeDone.trim() === "") return

    setTaskList((prev) => [taskToBeDone, ...prev])
    setTaskToBeDone("")
  }

  return(
    <section style={backgroundTheme}>
      <h2>To-Do List</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text"
          name="todolist"
          placeholder="Enter work...."
          value={taskToBeDone}
          onChange={handleTask}
          style={theme === "dark" ? { background: "#333", color: "#eee" } : {}}
          disabled={!canAdd}
          required
        />

        <button type="submit" disabled={!canAdd}>Add Task</button>
      </form>

      {!canAdd && <small style={{opacity : "0.8"}}>First login to add task</small>}
      <ul>
        {taskList.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

    </section>
  )
}