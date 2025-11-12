// components/CalendarView.jsx
import React, { useState } from 'react';

const CalendarView = ({ tasks = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const safeTasks = tasks || [];

  // ... rest of the component code remains the same, but use safeTasks instead of tasks
  const getTasksForDate = (day) => {
    const dateStr = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    ).toDateString();
    
    return safeTasks.filter(task => 
      task.dueDate && new Date(task.dueDate).toDateString() === dateStr
    );
  };

  // ... rest of the component
};

CalendarView.defaultProps = {
  tasks: []
};

export default CalendarView;