import { useState, useRef } from 'react'

function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef(null)

  const handleSubmit = () => {
    if (inputValue.trim()) {
      onAddTask(inputValue)
      setInputValue('') // ריקון השדה
      inputRef.current?.focus() // פוקוס חוזר ל-input
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  return (
    <div className="task-input">
      <input 
        ref={inputRef}
        type="text" 
        placeholder="Add a new task..." 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default TaskInput

