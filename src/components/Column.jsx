import React from 'react';
import TaskCard from './TaskCard';

function Column(props) {
  return (
    <div className="column">
      <h3>{props.title} ({props.tasks.length})</h3>

      {props.tasks.map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          moveTask={props.moveTask} 
          deleteTask={props.deleteTask} 
        />
      ))}
    </div>
  );
}

export default Column;