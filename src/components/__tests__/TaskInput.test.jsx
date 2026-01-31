import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskInput from '../TaskInput'

describe('TaskInput', () => {
  it('לא מוסיף משימה עם טקסט ריק', async () => {
    const mockAddTask = vi.fn()
    const user = userEvent.setup()

    render(<TaskInput onAddTask={mockAddTask} />)

    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByText('Add')

    // ניסיון להוסיף משימה עם שדה ריק
    await user.click(button)

    expect(mockAddTask).not.toHaveBeenCalled()
  })

  it('מוסיף משימה עם טקסט תקין', async () => {
    const mockAddTask = vi.fn()
    const user = userEvent.setup()

    render(<TaskInput onAddTask={mockAddTask} />)

    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByText('Add')

    // הקלדת טקסט
    await user.type(input, 'New Task')
    await user.click(button)

    expect(mockAddTask).toHaveBeenCalledWith('New Task')
  })

  it('ריקון שדה אחרי הוספה', async () => {
    const mockAddTask = vi.fn()
    const user = userEvent.setup()

    render(<TaskInput onAddTask={mockAddTask} />)

    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByText('Add')

    // הקלדת טקסט והוספה
    await user.type(input, 'New Task')
    await user.click(button)

    // בדיקה שהשדה התרוקן
    expect(input).toHaveValue('')
  })

  it('מוסיף משימה עם Enter key', async () => {
    const mockAddTask = vi.fn()
    const user = userEvent.setup()

    render(<TaskInput onAddTask={mockAddTask} />)

    const input = screen.getByPlaceholderText('Add a new task...')

    // הקלדת טקסט ולחיצה על Enter
    await user.type(input, 'New Task{Enter}')

    expect(mockAddTask).toHaveBeenCalledWith('New Task')
  })

  it('לא מוסיף משימה עם רווחים בלבד', async () => {
    const mockAddTask = vi.fn()
    const user = userEvent.setup()

    render(<TaskInput onAddTask={mockAddTask} />)

    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByText('Add')

    // הקלדת רווחים בלבד
    await user.type(input, '   ')
    await user.click(button)

    expect(mockAddTask).not.toHaveBeenCalled()
  })
})

