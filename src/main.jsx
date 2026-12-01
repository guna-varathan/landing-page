import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@styles/tokens.css';
import '@styles/reset.css';
import '@styles/layout.css';
import '@styles/components.css';
import '@styles/hero.css';
import '@styles/sections.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
