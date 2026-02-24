import { useState, useContext } from "react"
import { TaskContext } from "../context/TaskContext"

function TaskForm() {
  const [input, setInput] = useState("")
  const { addTask } = useContext(TaskContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    addTask(input)
    setInput("")
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a task"
      />
      <button type="submit">Add</button>
    </form>
  )
}

export default TaskForm