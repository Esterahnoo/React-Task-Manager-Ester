import { useState, useEffect } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'
import TaskCounter from './components/TaskCounter'
import './App.css'

// פונקציה לטעינת משימות מ-localStorage
const loadTasksFromStorage = () => {
  try {
    const stored = localStorage.getItem('tasks_v1')
    if (!stored) return []
    return JSON.parse(stored)
  } catch (error) {
    console.error('Error loading tasks:', error)
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(() => loadTasksFromStorage())
  const [filter, setFilter] = useState('all')

  // שמירת משימות ב-localStorage בכל שינוי
  useEffect(() => {
    localStorage.setItem('tasks_v1', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    if (!text.trim()) return // מניעת הוספת ריק
    
    const newTask = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now()
    }
    
    setTasks(prev => [newTask, ...prev]) // הוספה לראש הרשימה
  }

  const toggleTask = (id) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id 
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const editTask = (id, newText) => {
    if (!newText.trim()) return // מניעת שמירה של ריק
    
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, text: newText.trim() }
          : task
      )
    )
  }

  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed))
  }

  return (
    <div className="app">
      <h1>Task Manager</h1>
      <TaskInput onAddTask={addTask} />
      <FilterBar 
        filter={filter} 
        onFilterChange={setFilter}
        tasks={tasks}
        onClearCompleted={clearCompleted}
      />
      <TaskCounter tasks={tasks} />
      <TaskList 
        tasks={tasks} 
        filter={filter} 
        onToggleTask={toggleTask} 
        onDeleteTask={deleteTask}
        onEditTask={editTask}
      />
    </div>
  )
}

export default App

