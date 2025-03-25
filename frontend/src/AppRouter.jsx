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
import WeddingAttireSelection from "./components/invitation/Attire";
import WeddingAttirePreview from "./components/owambe/preview-attire";
import DetailedAttirePreview from "./components/cacheUI/attire-collection";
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
  EventSettings,
} from "./components/Dashboard/Render";
import { RSVPForm } from "./components/invitation/RSVPForm";
import QRCodeScanner from "./components/Dashboard/Render/QRCodeScanner";
import QRCodeScanner2 from "./components/Dashboard/Scanner/QRCodeScanner";
import ManualCheckin from "./components/Dashboard/Render/ManualCheckIn";
import OporifyLandingPage from "./components/Landing-Page/Index";
// import SeatingManager from "./components/Dashboard/EventSeating/SeatingManager";
import SeatingManager2 from "./components/Dashboard/EventSeating/Utils";
import WeddingFloorPlan from "./components/Dashboard/EventSeating/FloorPlan";
import EnhancedWeddingFloorPlan from "./components/Dashboard/FloorPlan/EnhancedWeddingFloorPlan";
// import SM from "./components/Dashboard/EventSeating/St";
import Seating from "./components/Dashboard/ImprovedSeating/SeatingManager";
import ExpenseTracker from "./components/cacheUI/ExpenseTracker";
import ExpenseTrackers from "./components/Dashboard/ExpenseTracker/ExpenseTracker";
import AuthContainer from "./components/Authentication";
import ResetPasswordPage from "./components/Authentication/ResetPasswordPage";
import { ThemeProvider } from "./contexts/ThemeContext";
import WeddingAttireCard from "./components/invitation/WeddingAttireCard";
import CheckinSuccess from "./components/Dashboard/Render/CheckinSuccess";
import EventChecklist from "./components/Dashboard/Render/CheckList";
import EventAttire from "./components/Dashboard/Render/EventAttire";
import { ManualCheckInProvider } from "./hooks/useManualCheckIn";
import WeddingEditorContainer from "./components/Dashboard/Render/Editor/WeddingEditorContainer";

const AppRouter = () => {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          {/* <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> */}
          <Route
            path="/login"
            element={<AuthContainer initialView="login" />}
          />
          <Route
            path="/register"
            element={<AuthContainer initialView="register" />}
          />
          <Route
            path="/forgot-password"
            element={<AuthContainer initialView="forgotPassword" />}
          />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route path="/invite" element={<WeddingInvitation />} />
          <Route path="/attire" element={<WeddingAttireSelection />} />
          <Route path="/rsvp" element={<RSVPForm />} />
          <Route path="/detailed" element={<DetailedAttirePreview />} />
          <Route path="/scanner" element={<QRCodeScanner />} />

          <Route path="/oporify" element={<OporifyLandingPage />} />
          <Route path="/mgr" element={<SeatingManager2 />} />
          <Route path="/floor" element={<WeddingFloorPlan />} />
          {/* <Route path="/sm" element={<SM />} /> */}
          <Route path="/test" element={<ExpenseTracker />} />
          <Route path="/test2" element={<ExpenseTrackers />} />
          {/* <Route path="/test3" element={<AuthContainer />} /> */}
          {/* CACHE */}
          <Route path="/test4" element={<EventChecklist />} />
          <Route path="/test5" element={<EventAttire />} />

          <Route path="/dump" element={<WeddingAttireCard />} />

          {/* <Route path="/owambe" element={<EventManagementLayout />}>

        </Route> */}
          <Route
            path="/owambe"
            element={
              <ManualCheckInProvider>
                <EventManagementLayout />
              </ManualCheckInProvider>
            }
          >
            <Route index element={<EventDashboard />} />
            {/* <Route path="editor" element={<EventEditor />} /> */}
            <Route path="editor" element={<WeddingEditorContainer />} />

            <Route path="guests" element={<EventGuests />} />
            <Route path="seating" element={<Seating />} />
            <Route path="attire" element={<EventAsoEbi />} />
            <Route path="vips" element={<EventVIPs />} />
            <Route path="analytics" element={<EventAnalytics />} />
            <Route path="settings" element={<EventSettings />} />
            <Route path="qrcode" element={<QRCodeScanner2 />} />
            <Route path="manual-check" element={<ManualCheckin />} />
            <Route path="success" element={<CheckinSuccess />} />
            <Route path="floor-plan" element={<EnhancedWeddingFloorPlan />} />
          </Route>

          <Route path="/preview" element={<WeddingAttirePreview />} />
          <Route path="/attire" element={<EventAsoEbi />}>
            <Route path="preview" element={<WeddingAttirePreview />} />
            <Route path="shopping" element={<WeddingAttirePreview />} />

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
    </ThemeProvider>
  );
};

export default AppRouter;
