import React from 'react';

const TestComponent: React.FC = () => {
  return (
    <div style={{
      height: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '24px',
      fontWeight: 'bold'
    }}>
      <div style={{
        background: 'white',
        color: 'black',
        padding: '40px',
        borderRadius: '16px',
        textAlign: 'center'
      }}>
        <h1>Test Component Working!</h1>
        <p>If you can see this, the basic setup is working.</p>
      </div>
    </div>
  );
};

export default TestComponent;
