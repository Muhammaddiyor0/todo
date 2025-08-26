import React from 'react'

export interface Task {
  id: number
  description: string
  deadline: string
  completed: boolean
}

interface TaskListProps {
  tasks: Task[]
  onToggleComplete: (id: number) => void
  onDeleteTask: (id: number) => void
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleComplete, onDeleteTask }) => {
  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          <span
            style={{ textDecoration: task.completed ? 'line-through' : 'none', cursor: 'pointer' }}
            onClick={() => onToggleComplete(task.id)}
          >
            {task.description} - {task.deadline}
          </span>
          <button onClick={() => onDeleteTask(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
