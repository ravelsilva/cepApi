import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { CepProvider } from './Context/CepProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CepProvider>
      <App />
    </CepProvider>
  </StrictMode>,
);
