import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  
  // Get user data from local storage
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    // Remove token and user data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Redirect to login
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <img src="/logo.png" alt="PlayField" className="h-10" />
        <Link to="/dashboard" className="text-xl font-bold text-gray-800">PlayField</Link>
      </div>

      <div className="flex items-center gap-6">
        <span className="text-gray-600 font-medium">Hello, {user?.name || 'User'}</span>
        <button 
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}