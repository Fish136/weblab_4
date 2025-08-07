import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ThemedBox = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        backgroundColor: theme.background,
        color: theme.color,
        padding: '30px',
        textAlign: 'center',
        borderRadius: '8px',
        marginTop: '20px',
      }}
    >
      <h2>This box changes with the theme</h2>
    </div>
  );
};

export default ThemedBox;
