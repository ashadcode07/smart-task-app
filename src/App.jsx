import React, { useState } from 'react';
import './App.css';
import AddTaskForm from './components/AddTaskForm';
import Column from './components/Column';
import WelcomeScreen from './components/WelcomeScreen';

import dashboardIcon from './assets/dashboard-icon.png';
import calendarIcon from './assets/calendar-icon.png';

function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [calendarDate, setCalendarDate] = useState('');

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    setTasks(updatedTasks);
  };

  const handleMoveTask = (taskId, direction) => {
    const columns = ['To Do', 'In Progress', 'Done'];
    const updatedTasks = tasks.map(task => {
      if (task.id === taskId) {
        const currentIndex = columns.indexOf(task.status);
        const newIndex = currentIndex + direction;
        return { ...task, status: columns[newIndex] };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  let displayedTasks = tasks;
  if (activeFilter !== 'All') {
    displayedTasks = tasks.filter(task => task.category === activeFilter);
  }

  const todoTasks = displayedTasks.filter(task => task.status === 'To Do');
  const inProgressTasks = displayedTasks.filter(task => task.status === 'In Progress');
  const doneTasks = displayedTasks.filter(task => task.status === 'Done');

  const tasksDueToday = tasks.filter(task => task.date === calendarDate);

  if (!isStarted) {
    return <WelcomeScreen onStart={() => setIsStarted(true)} />;
  }

  return (
    <div className="app-wrapper">
      
      <div className="app-layout">
        
        <div className="sidebar">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={dashboardIcon} alt="Dashboard" style={{ width: '28px', height: '28px' }} />
            Task Manager
          </h2>
          <br />
          <p>Total Tasks: {tasks.length}</p>
          <p>Completed: {tasks.filter(t => t.status === 'Done').length}</p>
          
          <br />
          <AddTaskForm onAddTask={handleAddTask} />
        </div>

        <div className="main-content">
          <h1>Dashboard</h1>
          
          <div className="filter-bar">
            {['All', 'Work', 'Personal', 'Quick Task'].map(cat => (
              <button 
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="board">
            <Column 
              title="To Do" 
              tasks={todoTasks} 
              moveTask={handleMoveTask} 
              deleteTask={handleDeleteTask} 
            />
            <Column 
              title="In Progress" 
              tasks={inProgressTasks} 
              moveTask={handleMoveTask} 
              deleteTask={handleDeleteTask} 
            />
            <Column 
              title="Done" 
              tasks={doneTasks} 
              moveTask={handleMoveTask} 
              deleteTask={handleDeleteTask} 
            />
          </div>
        </div>

        <div className="right-panel">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={calendarIcon} alt="Calendar" style={{ width: '28px', height: '28px' }} />
            Simple Calendar
          </h2>
          <br />
          <p>Select a date to see tasks:</p>
          <input 
            type="date" 
            value={calendarDate} 
            onChange={(e) => setCalendarDate(e.target.value)} 
            className="agenda-input"
          />
          
          <div style={{ marginTop: '20px' }}>
            {calendarDate === '' ? (
              <p style={{ color: '#8c7e6c', fontWeight: 'bold' }}>Please pick a date.</p>
            ) : tasksDueToday.length === 0 ? (
              <p style={{ color: '#8c7e6c', fontWeight: 'bold' }}>No tasks for this date!</p>
            ) : (
              tasksDueToday.map(t => (
                <div key={t.id} style={{ backgroundColor: '#fdfcf9', padding: '10px', margin: '10px 0', borderRadius: '8px', borderLeft: '4px solid #df0000', borderTop: '1px solid #eaddcf', borderRight: '1px solid #eaddcf', borderBottom: '1px solid #eaddcf' }}>
                  <strong style={{ color: '#4a4238' }}>{t.title}</strong>
                  <p style={{ fontSize: '12px', marginTop: '4px', color: '#8c7e6c', fontWeight: 'bold' }}>Status: {t.status}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      <footer className="app-footer">
        <p>© 2026 ASHAD RIZWAN | Web Programming Project</p>
      </footer>

    </div>
  );
}

export default App;