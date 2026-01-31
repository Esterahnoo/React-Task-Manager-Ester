import TaskItem from './TaskItem'

function TaskList({ tasks, filter, onToggleTask, onDeleteTask, onEditTask }) {
  // סינון משימות לפי הפילטר
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true // 'all'
  })

  return (
    <div className="task-list">
      {filteredTasks.length === 0 ? (
        <p>
          {tasks.length === 0 
            ? 'No tasks yet' 
            : filter === 'active' 
              ? 'No active tasks' 
              : filter === 'completed'
                ? 'No completed tasks'
                : 'No tasks yet'
          }
        </p>
      ) : (
        filteredTasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            onToggleTask={onToggleTask}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))
      )}
    </div>
  )
}

export default TaskList

