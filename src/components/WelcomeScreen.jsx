import React from 'react';
import wholesomeImage from '../assets/cartoon.png'; 

function WelcomeScreen(props) {
  return (
    <div className="welcome-container">

      <img src={wholesomeImage} alt="Don't Stress Illustration" className="cartoon-img" />
      
      <h1 style={{ color: '#333' }}>Task Manager</h1>
      <p style={{ color: '#555', marginTop: '10px', maxWidth: '400px', fontWeight: 'bold' }}>
        A friendly, student-built way to manage your work, personal, and quick tasks!
      </p>
      
      <br /><br />
      

      <button className="start-btn" onClick={props.onStart}>
        Open Dashboard 
      </button>
    </div>
  );
}

export default WelcomeScreen;