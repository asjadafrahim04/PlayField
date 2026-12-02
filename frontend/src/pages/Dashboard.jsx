import Sidebar from '../components/Sidebar';

export default function Dashboard() {
  // Get user data from local storage
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main Content on the right */}
      <main className="flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome back, {user?.name || 'User'}! 👋</h1>
          <p className="text-gray-500 mt-1">Here is what is happening with your bookings today.</p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-gray-500 text-sm font-semibold uppercase">Total Bookings</h2>
            <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-gray-500 text-sm font-semibold uppercase">Upcoming Games</h2>
            <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-gray-500 text-sm font-semibold uppercase">Favorite Turfs</h2>
            <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
          </div>
        </div>

        <div className="mt-8 bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Welcome to PlayField!</h3>
            <p className="text-gray-500">We will build the playground list and booking system here in the next phases.</p>
        </div>
      </main>
    </div>
  );
}