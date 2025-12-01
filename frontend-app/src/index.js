import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/App.css';
import App from './App';
//Main entry file that renders the React app to the DOM

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
