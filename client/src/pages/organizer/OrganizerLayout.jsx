
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const navClass = ({ isActive }) =>
  `px-3 py-1.5 rounded-lg text-sm font-medium transition ${
    isActive
      ? "bg-indigo-600 text-white"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

const OrganizerLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#e2e8f0]">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold">
              E
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">EventPass</h1>
              <p className="text-xs text-slate-500">Organizer Portal</p>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <NavLink to="/organizer/dashboard/my-events" className={navClass}>
              My Events
            </NavLink>
            <NavLink to="/organizer/dashboard/create-event" className={navClass}>
              Create Event
            </NavLink>
            <NavLink to="/organizer/dashboard/attendees" className={navClass}>
              Attendees
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-700">
              {user?.name}{" "}
              <span className="ml-1 text-xs px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium">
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
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
};

export default OrganizerLayout;
