import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';
import AppRouter from './AppRouter';
import "./styles/index.css"
// import "./styles/theme.css"
// import "./styles/styles.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
        <AppRouter />
    </AuthProvider>
  </StrictMode>,
)
