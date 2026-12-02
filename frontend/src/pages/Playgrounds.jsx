import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';

export default function Playgrounds() {
  const [playgrounds, setPlaygrounds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPlaygrounds = async () => {
      try {
        const response = await api.get('/playgrounds');
        setPlaygrounds(response.data);
      } catch (err) {
        setError('Failed to load playgrounds.');
      } finally {
        setLoading(false);
      }
    };

    fetchPlaygrounds();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Find Playgrounds</h1>

        {loading && <p className="text-gray-500">Loading playgrounds...</p>}
        {error && <p className="text-red-500 font-medium">{error}</p>}

        {!loading && playgrounds.length === 0 && (
          <p className="text-gray-500">No playgrounds found. If you are an owner, try creating one!</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playgrounds.map((pg) => (
            <div key={pg.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col">
              
              {/* Placeholder for Image */}
              <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                📷 Image Coming Soon
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-xl font-bold text-gray-800 mb-1">{pg.name}</h2>
                <p className="text-gray-500 text-sm mb-4">📍 {pg.address}</p>
                
                <div className="flex justify-between items-center border-t pt-4 mt-auto">
                  <div>
                    <span className="text-sm text-gray-500">Day Price</span>
                    <p className="font-bold text-gray-800">৳{pg.day_price}/hr</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Night Price</span>
                    <p className="font-bold text-gray-800">৳{pg.night_price}/hr</p>
                  </div>
                </div>
                
                {/* Updated button to use Link */}
                <Link 
                  to={`/playgrounds/${pg.id}`}
                  className="block text-center w-full mt-4 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  View Details & Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}