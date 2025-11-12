// components/Categories.jsx
import React, { useState } from 'react';

const Categories = ({ tasks = [], onCategorySelect }) => {
  const [newCategory, setNewCategory] = useState('');
  
  // Ensure tasks is always an array
  const safeTasks = tasks || [];
  
  // Extract unique categories from tasks
  const categories = [...new Set(safeTasks.map(task => task.category).filter(Boolean))];
  
  // Count tasks per category
  const categoryCounts = categories.reduce((acc, category) => {
    acc[category] = safeTasks.filter(task => task.category === category).length;
    return acc;
  }, {});

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      // Here you would typically update your categories state
      setNewCategory('');
    }
  };

  return (
    <div className="categories">
      <header className="categories-header">
        <h2>Categories</h2>
        <p>Organize your tasks by category</p>
      </header>

      <div className="add-category">
        <form onSubmit={handleAddCategory} className="add-category-form">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Add new category..."
          />
          <button type="submit" className="btn-primary">Add</button>
        </form>
      </div>

      <div className="categories-grid">
        <div 
          className="category-card all-tasks"
          onClick={() => onCategorySelect?.('all')}
        >
          <div className="category-icon">📋</div>
          <div className="category-info">
            <h3>All Tasks</h3>
            <span className="task-count">{safeTasks.length} tasks</span>
          </div>
        </div>

        {categories.map(category => (
          <div 
            key={category}
            className="category-card"
            onClick={() => onCategorySelect?.(category)}
          >
            <div className="category-icon">📁</div>
            <div className="category-info">
              <h3>{category}</h3>
              <span className="task-count">{categoryCounts[category]} tasks</span>
            </div>
            <button className="category-actions">⋯</button>
          </div>
        ))}

        {categories.length === 0 && (
          <div className="empty-categories">
            <p>No categories yet. Create your first category!</p>
          </div>
        )}
      </div>
    </div>
  );
};

Categories.defaultProps = {
  tasks: [],
  onCategorySelect: () => {}
};

export default Categories;