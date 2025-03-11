import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { TaskProvider } from './contexts/TaskContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import AccessibilityFeatures from './components/AccessibilityFeatures';
import EventManagementDesktop from './components/owambe/Page2';
// import WeddingInvitation from './components/owambe/Invite';
import AsoEbiSelectionComponent from './components/owambe/Aso-Ebi';
import WeddingAttireSelection from './components/owambe/Attire';
import WeddingAttirePreview from './components/owambe/preview-attire';
import DetailedAttirePreview from './components/owambe/attire-collection';
import WeddingAttireCardVisualization from './components/invitation/WeddingAttireCard';
import WeddingAttireCard from './components/invitation/WeddingAttireCard';
import WeddingInvitation from './components/invitation/WeddingInvitation';
// import EventManagementDesktop from './components/owambe/Event';

const AppRouter = () => {
  return (
    <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/invite" element={<WeddingInvitation />} />
          {/* <Route path="/invite" element={<WeddingInvitation />} /> */}
          <Route path="/owambe" element={<EventManagementDesktop />} />
          <Route path="/asoebi" element={<AsoEbiSelectionComponent />} />
          <Route path="/attire" element={<WeddingAttireSelection />} />
          <Route path="/preview" element={<WeddingAttirePreview />} />
          <Route path="/detailed" element={<DetailedAttirePreview />} />
          <Route path="/selection" element={<WeddingAttireSelection />} />
          {/* <Route path="/dump" element={<WeddingAttireCardVisualization />} /> */}
          <Route path="/dump" element={<WeddingAttireCard />} />
          
          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route 
              path="/dashboard" 
              element={
                <TaskProvider>
                  <AccessibilityFeatures>
                    <Dashboard />
                  </AccessibilityFeatures>
                </TaskProvider>
              } 
            />
            
            <Route 
              path="/profile" 
              element={<Profile />} 
            />
          </Route>
          
          {/* Redirect root to dashboard or login based on auth status */}
          <Route 
            path="*" 
            element={<Navigate to="/dashboard" replace />} 
          />
        </Routes>
    </Router>
  );
};

export default AppRouter;