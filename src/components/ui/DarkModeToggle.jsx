import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function DarkModeToggle({ darkMode, toggleDarkMode }) {
  return (
    <button 
      onClick={toggleDarkMode}
      style={{
        background: darkMode ? 'rgba(255, 215, 0, 0.2)' : 'rgba(255, 255, 255, 0.2)',
        border: darkMode ? '2px solid #ffd700' : '2px solid rgba(255, 255, 255, 0.4)',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'scale(1.1)';
        e.currentTarget.style.boxShadow = darkMode ? '0 0 15px #ffd700' : '0 0 10px rgba(255,255,255,0.5)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      title={darkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
    >
      {darkMode ? (
        <Sun size={20} color="#ffd700" />
      ) : (
        <Moon size={20} color="white" />
      )}
    </button>
  );
}