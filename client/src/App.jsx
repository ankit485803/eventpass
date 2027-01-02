import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import StudentLayout from "./pages/student/StudentLayout";
import BrowseEvents from "./pages/student/BrowseEvents";
import MyBookings from "./pages/student/MyBookings";
import RecommendedEvents from "./pages/student/RecommendedEvents";
import OrganizerLayout from "./pages/organizer/OrganizerLayout";
import CreateEvent from "./pages/organizer/CreateEvent";
import MyEvents from "./pages/organizer/MyEvents";
import Attendees from "./pages/organizer/Attendees";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminBookings from "./pages/admin/AdminBookings";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfService />} />

          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="events" replace />} />
            <Route path="events" element={<BrowseEvents />} />
            <Route path="my-bookings" element={<MyBookings />} />
            <Route path="recommended" element={<RecommendedEvents />} />
          </Route>

          <Route
            path="/organizer/dashboard"
            element={
              <ProtectedRoute allowedRoles={["organizer"]}>
                <OrganizerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="my-events" replace />} />
            <Route path="my-events" element={<MyEvents />} />
            <Route path="create-event" element={<CreateEvent />} />
            <Route path="attendees" element={<Attendees />} />
          </Route>

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="users" replace />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="bookings" element={<AdminBookings />} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
