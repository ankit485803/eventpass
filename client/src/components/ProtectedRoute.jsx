

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading EventPass...
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const redirectMap = {
      student: "/student/dashboard/events",
      organizer: "/organizer/dashboard/my-events",
      admin: "/admin/dashboard/users",
    };
    return <Navigate to={redirectMap[user.role] || "/login"} replace />;
  }

  return children;
};

export default ProtectedRoute;
