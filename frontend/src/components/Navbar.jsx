import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;
  return (
    <nav className="bg-white border-b sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="font-bold text-lg text-indigo-600">EmpAnalytics</Link>
        <div className="flex flex-wrap gap-3 text-sm items-center">
          <Link to="/" className="hover:text-indigo-600">Dashboard</Link>
          <Link to="/employees" className="hover:text-indigo-600">Employees</Link>
          <Link to="/analytics" className="hover:text-indigo-600">Analytics</Link>
          {user.role === 'admin' && (
            <Link to="/employees/new" className="hover:text-indigo-600">Add Employee</Link>
          )}
          <span className="text-slate-500">{user.name} ({user.role})</span>
          <button
            onClick={() => { logout(); navigate('/login'); }}
            className="px-3 py-1 rounded bg-slate-900 text-white hover:bg-slate-700"
          >Logout</button>
        </div>
      </div>
    </nav>
  );
}
