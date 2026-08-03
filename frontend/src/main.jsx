import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { AuthProvider } from './authContext.jsx';
import ProjectRoutes from './Routes.jsx';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider, BaseStyles } from '@primer/react'; // 1. Import Primer styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <BaseStyles>
        <AuthProvider>
          <Router>
            <ProjectRoutes />
          </Router>
        </AuthProvider>
      </BaseStyles>
    </ThemeProvider>
  </React.StrictMode>
);