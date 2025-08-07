import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import ThemedBox from './components/ThemedBox';
import './App.css'; 

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <h1>Theme Switcher</h1>
        <ThemeToggle />
        <ThemedBox />
      </div>
    </ThemeProvider>
  );
}

export default App;
