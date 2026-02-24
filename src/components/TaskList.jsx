import { useContext } from "react"
import { TaskContext } from "../context/TaskContext"

function TaskList() {
  const { tasks, deleteTask, toggleTask } = useContext(TaskContext)

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <span
            onClick={() => toggleTask(task.id)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            {task.text}
          </span>
          <button onClick={() => deleteTask(task.id)}>X</button>
        </li>
      ))}
    </ul>
  )
}

export default TaskList