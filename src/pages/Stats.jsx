import { useContext, useMemo } from "react"
import { TaskContext } from "../context/TaskContext"

function Stats() {
  const { tasks } = useContext(TaskContext)

  const totalTasks = tasks.length

  const completedTasks = useMemo(() => {
    return tasks.filter(task => task.completed).length
  }, [tasks])

  const pendingTasks = totalTasks - completedTasks

  return (
    <div>
      <h2>Task Statistics</h2>
      <p>Total Tasks: {totalTasks}</p>
      <p>Completed Tasks: {completedTasks}</p>
      <p>Pending Tasks: {pendingTasks}</p>
    </div>
  )
}

export default Stats