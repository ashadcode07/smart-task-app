import React, { useState } from 'react';

function AddTaskForm(props) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Quick Task');
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(), 
      title: title,
      category: category,
      date: date,
      status: 'To Do' 
    };

    props.onAddTask(newTask);

    setTitle('');
    setDate('');
    setCategory('Quick Task');
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>➕ Add New Task</h3>
      
      <input 
        type="text" 
        placeholder="What needs to be done?" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        required 
      />
      
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Quick Task">Quick Task</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
      </select>
      
      <input 
        type="date" 
        value={date} 
        onChange={(e) => setDate(e.target.value)} 
        required 
      />
      
      <button type="submit">Save Task</button>
    </form>
  );
}

export default AddTaskForm;