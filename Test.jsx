import React from 'react';

const Test = () => {
  return (
    <div style={{ 
      padding: '50px', 
      fontFamily: 'Arial', 
      fontSize: '24px',
      background: '#00eaaf',
      color: 'white',
      minHeight: '100vh'
    }}>
      <h1>✅ React is Working!</h1>
      <p>If you see this, React is loading correctly.</p>
      <p>The Zero-Carbon website should work.</p>
      <a href="#home" style={{ color: 'white', fontSize: '18px', display: 'block', marginTop: '20px' }}>
        → Click here to go to main website
      </a>
    </div>
  );
};

export default Test;
