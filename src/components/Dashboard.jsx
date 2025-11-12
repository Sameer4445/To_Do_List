import React from 'react';

const Dashboard = ({ stats = {}, recentTasks = [] }) => {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>My Todo Dashboard</h1>
        <p>Welcome back! Here's your progress</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-info">
            <h3>Total Tasks</h3>
            <span className="stat-number">{stats.total || 0}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>Completed</h3>
            <span className="stat-number">{stats.completed || 0}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⏰</div>
          <div className="stat-info">
            <h3>Pending</h3>
            <span className="stat-number">{stats.pending || 0}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🚨</div>
          <div className="stat-info">
            <h3>Overdue</h3>
            <span className="stat-number">{stats.overdue || 0}</span>
          </div>
        </div>
      </div>

      <div className="recent-tasks">
        <h2>Recent Tasks</h2>
        <div className="tasks-list">
          {recentTasks.length === 0 ? (
            <p>No tasks yet. Add your first task!</p>
          ) : (
            recentTasks.map(task => (
              <div key={task.id} className={`task-item ${task.priority || 'medium'}`}>
                <span className="task-title">{task.title || 'Untitled Task'}</span>
                <span className="task-due-date">{task.dueDate || 'No due date'}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;