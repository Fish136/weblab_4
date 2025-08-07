import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

const lightTheme = {
  background: '#ffffff',
  color: '#000000',
};

const darkTheme = {
  background: '#1e1e1e',
  color: '#ffffff',
};

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState('light');

  useEffect(() => {
    const stored = localStorage.getItem('app-theme');
    if (stored) setThemeName(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem('app-theme', themeName);
  }, [themeName]);

  const toggleTheme = () => {
    setThemeName(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const theme = themeName === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ themeName, theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
