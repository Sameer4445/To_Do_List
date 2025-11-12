// components/Layout.jsx
import React, { useState } from 'react';
import Dashboard from './Dashboard'; // Remove "components/" from path
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import Categories from './Categories';
import CalendarView from './CalendarView';
import Settings from './Settings';

const Layout = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  // Safe calculation of stats
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => 
      !t.completed && 
      t.dueDate && 
      new Date(t.dueDate) < new Date()
    ).length
  };

  const recentTasks = tasks.slice(0, 5);

  const handleAddTask = (task) => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === task.id ? task : t));
      setEditingTask(null);
    } else {
      setTasks([...tasks, task]);
    }
  };

  const handleEditTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    setEditingTask(task);
    setCurrentView('add');
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleToggleComplete = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard stats={stats} recentTasks={recentTasks} />;
      case 'list':
        return (
          <TaskList
            tasks={tasks}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />
        );
      case 'add':
        return (
          <TaskForm
            onSubmit={handleAddTask}
            editTask={editingTask}
            onCancel={() => {
              setEditingTask(null);
              setCurrentView('list');
            }}
          />
        );
      case 'categories':
        return <Categories tasks={tasks} onCategorySelect={setCurrentView} />;
      case 'calendar':
        return <CalendarView tasks={tasks} />;
      case 'settings':
        return <Settings userSettings={{}} onSettingsUpdate={() => {}} />;
      default:
        return <Dashboard stats={stats} recentTasks={recentTasks} />;
    }
  };

  return (
    <div className="app">
      <nav className="sidebar">
        <div className="logo">
          <h2>✅ TodoApp</h2>
        </div>
        
        <ul className="nav-menu">
          <li>
            <button 
              className={currentView === 'dashboard' ? 'active' : ''}
              onClick={() => setCurrentView('dashboard')}
            >
              📊 Dashboard
            </button>
          </li>
          <li>
            <button 
              className={currentView === 'list' ? 'active' : ''}
              onClick={() => setCurrentView('list')}
            >
              📝 All Tasks
            </button>
          </li>
          <li>
            <button 
              className={currentView === 'add' ? 'active' : ''}
              onClick={() => setCurrentView('add')}
            >
              ➕ Add Task
            </button>
          </li>
          <li>
            <button 
              className={currentView === 'categories' ? 'active' : ''}
              onClick={() => setCurrentView('categories')}
            >
              📁 Categories
            </button>
          </li>
          <li>
            <button 
              className={currentView === 'calendar' ? 'active' : ''}
              onClick={() => setCurrentView('calendar')}
            >
              📅 Calendar
            </button>
          </li>
          <li>
            <button 
              className={currentView === 'settings' ? 'active' : ''}
              onClick={() => setCurrentView('settings')}
            >
              ⚙️ Settings
            </button>
          </li>
        </ul>
      </nav>

      <main className="main-content">
        {renderCurrentView()}
      </main>
    </div>
  );
};

export default Layout;