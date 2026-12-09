import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function StudyPlanner() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('react-class-tasks')) || []
    } catch {
      return []
    }
  })
  const [taskText, setTaskText] = useState('')
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('All')
  const filteredTasks = tasks.filter(task => filter === 'All' || (filter === 'Active' && !task.completed) || (filter === 'Completed' && task.completed))

  useEffect(() => {
    localStorage.setItem('react-class-tasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask(event) {
    event.preventDefault()
    if (taskText.trim() === '') { setError('Please type a task before adding it.'); return }
    const newTask = { id: Date.now(), text: taskText.trim(), completed: false }
    setTasks([...tasks, newTask])
    setTaskText('')
    setError('')
  }

  function toggleTask(taskId) {
    const updatedTasks = tasks.map(task => task.id === taskId ? { ...task, completed: !task.completed } : task)
    setTasks(updatedTasks)
  }

  function deleteTask(taskId) {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  return (
    <section className="page application-page">
      <div className="page-intro-row"><div><p className="eyebrow">PROJECT 01 · STATE, EVENTS &amp; LOCAL SAVE</p><h1 className="page-title">Study Planner</h1><p className="page-subtitle">Write down a task, then check it off when it is done.</p></div><span className="page-number">03 / 05</span></div>
      <Link className="back-link" to="/">← Home / all projects</Link>
      <div className="application-panel">
        <form className="task-form" onSubmit={addTask}>
          <input value={taskText} onChange={event => { setTaskText(event.target.value); setError('') }} placeholder="What do you need to do?" aria-label="New task" />
          <button className="primary-button" type="submit">Add task +</button>
        </form>
        {error && <p className="input-error">{error}</p>}
        <div className="task-filter-row" aria-label="Filter tasks">
          {['All', 'Active', 'Completed'].map(item => <button type="button" key={item} className={filter === item ? 'task-filter selected' : 'task-filter'} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        {tasks.length === 0 ? <p className="empty-message">Your list is empty. Add your first task above.</p> : filteredTasks.length === 0 ? <p className="empty-message">No {filter.toLowerCase()} tasks right now.</p> : <ul className="task-list">{filteredTasks.map(task => <li key={task.id}>
          <label><input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} /><span className={task.completed ? 'completed-task' : ''}>{task.text}</span></label>
          <button className="delete-button" onClick={() => deleteTask(task.id)}>Delete</button>
        </li>)}</ul>}
        <p className="list-count">Completed {tasks.filter(task => task.completed).length} of {tasks.length} tasks</p>
        <p className="storage-note">Your tasks save automatically on this browser.</p>
      </div>
    </section>
  )
}

export default StudyPlanner
