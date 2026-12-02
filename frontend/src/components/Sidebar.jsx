import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) => `
    flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors
    ${isActive(path) 
      ? 'bg-blue-50 text-blue-700' 
      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}
  `;

  // Safely get user data
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;
  
  // Check if role is OWNER or ADMIN
  const isOwner = user?.role === 'OWNER' || user?.role === 'ADMIN';

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <img src="/logo.png" alt="PlayField" className="h-8" />
        <span className="text-lg font-bold text-gray-800">PlayField</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <Link to="/dashboard" className={linkClass('/dashboard')}>
          <span>🏠</span> Dashboard
        </Link>
        
        {/* Only show this to OWNERS */}
        {isOwner && (
          <Link to="/create-playground" className={linkClass('/create-playground')}>
            <span>➕</span> Add Playground
          </Link>
        )}

        <Link to="/playgrounds" className={linkClass('/playgrounds')}>
          <span>⚽</span> Find Playgrounds
        </Link>
        <Link to="/my-bookings" className={linkClass('/my-bookings')}>
          <span>📅</span> My Bookings
        </Link>
        <Link to="/favourites" className={linkClass('/favourites')}>
          <span>❤️</span> Favourites
        </Link>
        <Link to="/profile" className={linkClass('/profile')}>
          <span>👤</span> Profile
        </Link>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-colors"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}