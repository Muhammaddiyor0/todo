import React, { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import TaskList, { Task } from './components/TaskList'

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('tasks')
    if (stored) setTasks(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const onAddTask = (description: string, deadline: string) => {
    const newTask: Task = {
      id: Date.now(),
      description,
      deadline,
      completed: false,
    }
    setTasks(prev => [...prev, newTask])
  }

  const onToggleComplete = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const onDeleteTask = (id: number) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  return (
    <div>
      <h1>To-Do List</h1>
      <TaskForm onAddTask={onAddTask} />
      <TaskList tasks={tasks} onToggleComplete={onToggleComplete} onDeleteTask={onDeleteTask} />
    </div>
  )
}

export default App
