import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { TaskProvider } from "./contexts/TaskContext";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import Dashboard from "./components/Dashboard";
import Profile from "./components/Profile";
import AccessibilityFeatures from "./components/AccessibilityFeatures";
// import EventManagementDesktop from "./components/Dashboard/Dashboard";
// import WeddingInvitation from './components/owambe/Invite';
// import AsoEbiSelectionComponent from "./components/owambe/Aso-Ebi";
import WeddingAttireSelection from "./components/invitation/Attire";
import WeddingAttirePreview from "./components/owambe/preview-attire";
// import DetailedAttirePreview from "./components/owambe/attire-collection";
// import WeddingAttireCardVisualization from "./components/invitation/WeddingAttireCard";
// import WeddingAttireCard from "./components/invitation/WeddingAttireCard";
// import EventManagementDesktop from './components/owambe/Event';
import WeddingInvitation from "./components/invitation/WeddingInvitation";
import { 
  EventManagementLayout,
  EventDashboard,
  EventEditor,
  EventGuests,
  EventSeating,
  EventAsoEbi,
  EventVIPs,
  EventAnalytics,
  EventSettings
} from './components/Dashboard/Render';
import { RSVPForm } from "./components/invitation/RSVPForm";

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/invite" element={<WeddingInvitation />} />
          <Route path="/attire" element={<WeddingAttireSelection />} />
        <Route path="/rsvp" element={<RSVPForm />} />
        {/* <Route path="/invite" element={<WeddingInvitation />} /> */}
        {/* <Route path="/owambe" element={<EventManagementDesktop />} />
          <Route path="/asoebi" element={<AsoEbiSelectionComponent />} />
          <Route path="/preview" element={<WeddingAttirePreview />} />
          <Route path="/detailed" element={<DetailedAttirePreview />} />
          <Route path="/selection" element={<WeddingAttireSelection />} /> */}
        {/* <Route path="/dump" element={<WeddingAttireCardVisualization />} /> */}
        {/* <Route path="/dump" element={<WeddingAttireCard />} /> */}
        <Route path="/owambe" element={<EventManagementLayout />}>
          <Route index element={<EventDashboard />} />
          <Route path="editor" element={<EventEditor />} />
          <Route path="guests" element={<EventGuests />} />
          <Route path="seating" element={<EventSeating />} />
          <Route path="attire" element={<EventAsoEbi />} />
          <Route path="vips" element={<EventVIPs />} />
          <Route path="analytics" element={<EventAnalytics />} />
          <Route path="settings" element={<EventSettings />} />
        </Route>

        <Route path="/attire" element={<EventAsoEbi />}>
          <Route path="preview" element={<WeddingAttirePreview />} />
          {/* <Route path="editor" element={<EventEditor />} />
          <Route path="guests" element={<EventGuests />} />
          <Route path="seating" element={<EventSeating />} />
          <Route path="attire" element={<EventAsoEbi />} />
          <Route path="vips" element={<EventVIPs />} />
          <Route path="analytics" element={<EventAnalytics />} />
          <Route path="settings" element={<EventSettings />} /> */}
        </Route>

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

          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Redirect root to dashboard or login based on auth status */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
