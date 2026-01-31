import { useState, useRef, useEffect } from 'react'

function TaskItem({ task, onToggleTask, onDeleteTask, onEditTask }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const editInputRef = useRef(null)

  // פוקוס אוטומטי על input כשנכנסים למצב עריכה
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus()
      editInputRef.current.select()
    }
  }, [isEditing])

  // עדכון editText כשהמשימה משתנה מבחוץ
  useEffect(() => {
    if (!isEditing) {
      setEditText(task.text)
    }
  }, [task.text, isEditing])

  const handleSave = () => {
    if (editText.trim()) {
      onEditTask(task.id, editText)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditText(task.text)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  if (isEditing) {
    return (
      <div className={`task-item editing ${task.completed ? 'completed' : ''}`}>
        <input 
          ref={editInputRef}
          type="text" 
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="edit-input"
        />
        <button onClick={handleSave} className="save-btn">Save</button>
        <button onClick={handleCancel} className="cancel-btn">Cancel</button>
      </div>
    )
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input 
        type="checkbox" 
        checked={task.completed}
        onChange={() => onToggleTask(task.id)}
      />
      <span>{task.text}</span>
      <button onClick={() => setIsEditing(true)} className="edit-btn">Edit</button>
      <button onClick={() => onDeleteTask(task.id)} className="delete-btn">Delete</button>
    </div>
  )
}

export default TaskItem

