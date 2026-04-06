import React from 'react';

function TaskCard(props) {
  const task = props.task;

  let catClass = "cat-Quick";
  if (task.category === "Work") catClass = "cat-Work";
  if (task.category === "Personal") catClass = "cat-Personal";

  return (
    <div className={`task-card ${catClass}`}>
      <span className="task-category">{task.category}</span>
      <h4>{task.title}</h4>
    
      
      <div className="task-actions">

        {task.status !== 'To Do' ? (
          <button onClick={() => props.moveTask(task.id, -1)}>⬅️ Back</button>
        ) : <span></span>}

        <button onClick={() => props.deleteTask(task.id)}>🗑️</button>

        {task.status !== 'Done' ? (
          <button onClick={() => props.moveTask(task.id, 1)}>Next ➡️</button>
        ) : <span></span>}
      </div>
    </div>
  );
}

export default TaskCard;