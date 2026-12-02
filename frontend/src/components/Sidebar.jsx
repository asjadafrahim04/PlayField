import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Helper function to highlight the active link
  const isActive = (path) => location.pathname === path;

  const linkClass = (path) => `
    flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors
    ${isActive(path) 
      ? 'bg-blue-50 text-blue-700' 
      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
  `;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <img src="/logo.png" alt="PlayField" className="h-8" />
        <span className="text-lg font-bold text-gray-800">PlayField</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <Link to="/dashboard" className={linkClass('/dashboard')}>
           <strong>Dashboard</strong>
        </Link>
        <Link to="/playgrounds" className={linkClass('/playgrounds')}>
          <strong>Find Playgrounds</strong>
        </Link>
        <Link to="/my-bookings" className={linkClass('/my-bookings')}>
          <strong>My Bookings</strong> 
        </Link>
        <Link to="/favourites" className={linkClass('/favourites')}>
          <strong>Favourites</strong> 
        </Link>
        <Link to="/profile" className={linkClass('/profile')}>
          <strong>Profile</strong> 
        </Link>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-colors"
        >
          <strong>Logout</strong> 
        </button>
      </div>
    </aside>
  );
}