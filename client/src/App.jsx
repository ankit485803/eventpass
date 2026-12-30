import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import OrganizerLayout from "./pages/organizer/OrganizerLayout";
import CreateEvent from "./pages/organizer/CreateEvent";
import MyEvents from "./pages/organizer/MyEvents";
import Attendees from "./pages/organizer/Attendees";
import StudentLayout from "./pages/student/StudentLayout";
import BrowseEvents from "./pages/student/BrowseEvents";
import MyBookings from "./pages/student/MyBookings";


const DashboardShell = ({ title, subtitle }) => {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900">EventPass</h1>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-700">
            {user?.name}{" "}
            <span className="text-xs px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium">
              {user?.role}
            </span>
          </span>
          <button
            onClick={logout}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500 mt-1">
            Dashboard shell is live and role-protected.
          </p>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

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
            path="/admin/dashboard/*"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <DashboardShell
                  title="Admin Dashboard"
                  subtitle="Users · Organizers · Events · Bookings"
                />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
