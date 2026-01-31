import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FilterBar from '../FilterBar'

describe('FilterBar', () => {
  const mockTasks = [
    { id: '1', text: 'Task 1', completed: false, createdAt: Date.now() },
    { id: '2', text: 'Task 2', completed: true, createdAt: Date.now() },
  ]

  it('משנה פילטר כשלוחצים על כפתור', async () => {
    const mockFilterChange = vi.fn()
    const user = userEvent.setup()

    render(
      <FilterBar
        filter="all"
        onFilterChange={mockFilterChange}
        tasks={mockTasks}
        onClearCompleted={vi.fn()}
      />
    )

    const activeButton = screen.getByText('Active')
    await user.click(activeButton)

    expect(mockFilterChange).toHaveBeenCalledWith('active')
  })

  it('כפתור נבחר מסומן כ-active', () => {
    render(
      <FilterBar
        filter="active"
        onFilterChange={vi.fn()}
        tasks={mockTasks}
        onClearCompleted={vi.fn()}
      />
    )

    const activeButton = screen.getByText('Active')
    expect(activeButton).toHaveClass('active')
  })

  it('כפתור לא נבחר לא מסומן כ-active', () => {
    render(
      <FilterBar
        filter="all"
        onFilterChange={vi.fn()}
        tasks={mockTasks}
        onClearCompleted={vi.fn()}
      />
    )

    const activeButton = screen.getByText('Active')
    expect(activeButton).not.toHaveClass('active')
  })

  it('מציג כפתור Clear Completed רק אם יש completed משימות', () => {
    const { rerender } = render(
      <FilterBar
        filter="all"
        onFilterChange={vi.fn()}
        tasks={mockTasks}
        onClearCompleted={vi.fn()}
      />
    )

    // יש completed משימות - הכפתור צריך להופיע
    expect(screen.getByText('Clear Completed')).toBeInTheDocument()

    // אין completed משימות - הכפתור לא צריך להופיע
    const onlyActiveTasks = [
      { id: '1', text: 'Task 1', completed: false, createdAt: Date.now() },
    ]
    rerender(
      <FilterBar
        filter="all"
        onFilterChange={vi.fn()}
        tasks={onlyActiveTasks}
        onClearCompleted={vi.fn()}
      />
    )

    expect(screen.queryByText('Clear Completed')).not.toBeInTheDocument()
  })

  it('קורא ל-onClearCompleted כשלוחצים על Clear Completed', async () => {
    const mockClearCompleted = vi.fn()
    const user = userEvent.setup()

    render(
      <FilterBar
        filter="all"
        onFilterChange={vi.fn()}
        tasks={mockTasks}
        onClearCompleted={mockClearCompleted}
      />
    )

    const clearButton = screen.getByText('Clear Completed')
    await user.click(clearButton)

    expect(mockClearCompleted).toHaveBeenCalled()
  })
})

