import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

/**
 * React 18 Application Entry Point
 * 
 * Viva explanation:
 * - ReactDOM.createRoot uses the new concurrent renderer introduced in React 18.
 * - React.StrictMode helps detect potential bugs, deprecated lifecycle methods, and side effects during development.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
