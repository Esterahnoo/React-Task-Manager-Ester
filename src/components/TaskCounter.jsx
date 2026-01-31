function TaskCounter({ tasks }) {
  const activeCount = tasks.filter(task => !task.completed).length
  const taskText = activeCount === 1 ? 'task' : 'tasks'
  
  return (
    <div className="task-counter">
      <p>{activeCount} {taskText} remaining</p>
    </div>
  )
}

export default TaskCounter

