
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tasks')) || [];
    } catch {
      return [];
    }
  });

  const [taskName, setTaskName] = useState('');
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();

    const name = taskName.trim();

    if (!name) {
      setError('Task name is required.');
      return;
    }

    if (tasks.some(task =>
      task.name.toLowerCase() === name.toLowerCase()
    )) {
      setError('This task already exists.');
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        name,
        completed: false
      }
    ]);

    setTaskName('');
    setError('');
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  }
 
  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  const activeCount = tasks.length - completedCount;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Active') return !task.completed;
    if (filter === 'Completed') return task.completed;
    return true;
  });

  return (
    <div className="app">
      <header className="header">
        <div className="logo">✓</div>
        <div>
          <h1>TaskFlow</h1>
          <p>Your personal productivity space</p>
        </div>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Stay organized. Get things done.</h2>
            <p>Small steps every day lead to big achievements.</p>
          </div>
          <div className="welcome-icon">✦</div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <strong>{tasks.length}</strong>
          </div>
          <div className="stat-card">
            <span>Active Tasks</span>
            <strong>{activeCount}</strong>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </div>
        </section>

        <section className="task-panel">
          <h2>Add a New Task</h2>

          <form onSubmit={addTask} className="task-form">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={taskName}
              onChange={e => {
                setTaskName(e.target.value);
                setError('');
              }}
              aria-label="New task"
            />

            <button type="submit">+ Add Task</button>
          </form>

          {error && <p className="error" role="alert">{error}</p>}

          <div className="task-heading">
            <h2>My Tasks</h2>

            <div className="filters">
              {['All', 'Active', 'Completed'].map(item => (
                <button
                  key={item}
                  className={filter === item ? 'filter active' : 'filter'}
                  onClick={() => setFilter(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <div className="empty">
                <span>✧</span>
                <h3>No tasks here yet</h3>
                <p>Add a task to get started!</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <div className="task-item" key={task.id}>
                  <label className="task-label">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      aria-label={task.name}
                    />
                    <span className={task.completed ? 'task-name completed' : 'task-name'}>
                      {task.name}
                    </span>
                  </label>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Delete ${task.name}`}
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>

          <footer className="footer">
            {completedCount} of {tasks.length} tasks completed
          </footer>
        </section>
      </main>
    </div>
  );
}
export function qualityGateFailureDemo() {
    const value = Math.random();

    if (value > 0.5) {
        return "High";
    }

    return "Low";
}
export default App;
