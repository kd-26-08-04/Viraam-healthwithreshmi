import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/admin.css';
import AdminPage from './components/AdminPage';

createRoot(document.getElementById('admin-root')).render(
  <StrictMode>
    <AdminPage />
  </StrictMode>
);
