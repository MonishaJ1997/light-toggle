import React, { useState } from 'react';

const LightToggle = () => {
  const [isLightOn, setIsLightOn] = useState(false);

  const toggleLight = () => {
    setIsLightOn((prev) => !prev);
  };

  return (
    <div
      style={{
        padding: '40px',
        textAlign: 'center',
        backgroundColor: isLightOn ? '#fffacd' : '#2f2f2f',
        color: isLightOn ? '#000' : '#fff',
        height: '100vh',
        transition: 'all 0.3s ease',
      }}
    >
      <h1>{isLightOn ? '💡 Light ON' : '💤 Light OFF'}</h1>
      <button
        onClick={toggleLight}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: isLightOn ? '#fdd835' : '#424242',
          color: isLightOn ? '#000' : '#fff',
          border: 'none',
          borderRadius: '5px',
        }}
      >
        {isLightOn ? 'Turn OFF' : 'Turn ON'}
      </button>
    </div>
  );
};

export default LightToggle;
