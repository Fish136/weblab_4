import React, { useState } from 'react';
import './ToggleVisibility.css'; 

const ToggleVisibility = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleContent = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="toggle-container">
      <h1>Toggle Visibility</h1>
      <button onClick={toggleContent}>
        {isVisible ? 'Hide Content' : 'Show Content'}
      </button>

      {isVisible && (
        <p className="sample-text">
          Kasane Teto (重音テト) is a Japanese (and later English) UTAU who was originally created as a troll "VOCALOID" by fans.
        </p>
      )}
    </div>
  );
};

export default ToggleVisibility;
