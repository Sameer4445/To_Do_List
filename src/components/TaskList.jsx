import React, { useState } from 'react';

const TaskList = ({ tasks = [], onToggleComplete, onDelete, onEdit }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    if (filter === 'high') return task.priority === 'high';
    return true;
  });

  return (
    <div className="task-list">
      <div className="task-list-header">
        <h2>All Tasks ({tasks.length})</h2>
        <div className="controls">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="high">High Priority</option>
          </select>

          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="created">Created Date</option>
          </select>
        </div>
      </div>

      <div className="tasks-container">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found. {tasks.length === 0 ? 'Add a new task to get started!' : 'Try changing your filters.'}</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className={`task-card ${task.priority || 'medium'} ${task.completed ? 'completed' : ''}`}>
              <div className="task-main">
                <input
                  type="checkbox"
                  checked={task.completed || false}
                  onChange={() => onToggleComplete(task.id)}
                  className="complete-checkbox"
                />
                
                <div className="task-content">
                  <h3 className="task-title">{task.title || 'Untitled Task'}</h3>
                  <p className="task-description">{task.description}</p>
                  <div className="task-meta">
                    {task.dueDate && (
                      <span className="due-date">📅 {task.dueDate}</span>
                    )}
                    <span className={`priority-badge ${task.priority || 'medium'}`}>
                      {task.priority || 'medium'}
                    </span>
                    {task.category && (
                      <span className="category-tag">{task.category}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="task-actions">
                <button 
                  onClick={() => onEdit(task.id)}
                  className="btn-edit"
                >
                  ✏️
                </button>
                <button 
                  onClick={() => onDelete(task.id)}
                  className="btn-delete"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;