import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LegalPage from './LegalPage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LegalPage kind="privacy" />
  </StrictMode>,
);
