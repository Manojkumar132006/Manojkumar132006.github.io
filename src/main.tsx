import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/site.css';
import './styles/motion.css';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root mount point #root was not found.');
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
