function FilterBar({ filter, onFilterChange, tasks, onClearCompleted }) {
  const hasCompleted = tasks.some(task => task.completed)

  return (
    <div className="filter-bar">
      <button 
        className={filter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
      >
        All
      </button>
      <button 
        className={filter === 'active' ? 'active' : ''}
        onClick={() => onFilterChange('active')}
      >
        Active
      </button>
      <button 
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => onFilterChange('completed')}
      >
        Completed
      </button>
      {hasCompleted && (
        <button 
          onClick={onClearCompleted}
          className="clear-completed-btn"
        >
          Clear Completed
        </button>
      )}
    </div>
  )
}

export default FilterBar

