import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';

export default function PlaygroundDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [playground, setPlayground] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Booking States
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [selectedSport, setSelectedSport] = useState('Football'); // Default

  useEffect(() => {
    const fetchPlayground = async () => {
      try {
        const response = await api.get(`/playgrounds/${id}`);
        setPlayground(response.data);
      } catch (err) {
        setError('Failed to load playground details.');
      } finally {
        setLoading(false);
      }
    };

    fetchPlayground();
  }, [id]);

  // Hardcoded slots for now (We will make these dynamic later)
  const availableSlots = [
    "08:00 - 09:00",
    "09:00 - 10:00",
    "10:00 - 11:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
    "21:00 - 22:00"
  ];

  const handleBooking = () => {
    if (!selectedDate || !selectedSlot) {
      alert("Please select a date and a time slot.");
      return;
    }
    // We will connect this to a real booking API in the next phase!
    alert(`Booking Confirmed for ${playground.name}\nDate: ${selectedDate}\nTime: ${selectedSlot}\nSport: ${selectedSport}`);
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;
  if (!playground) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <button onClick={() => navigate('/playgrounds')} className="text-blue-600 mb-4 hover:underline">
          ← Back to Playgrounds
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side: Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-64 bg-gray-300 flex items-center justify-center text-gray-500 text-xl">
                📷 Main Playground Image
              </div>
              <div className="p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{playground.name}</h1>
                <p className="text-gray-500 mb-6">📍 {playground.address}</p>
                
                <h2 className="text-xl font-bold text-gray-800 mb-2">About this turf</h2>
                <p className="text-gray-600 mb-6">{playground.description || 'No description provided.'}</p>
                
                <h2 className="text-xl font-bold text-gray-800 mb-2">Pricing</h2>
                <div className="flex gap-8 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <span className="block text-sm text-gray-500">Day (6AM - 6PM)</span>
                    <span className="text-xl font-bold text-gray-800">৳{playground.day_price}/hr</span>
                  </div>
                  <div>
                    <span className="block text-sm text-gray-500">Night (6PM - 11PM)</span>
                    <span className="text-xl font-bold text-gray-800">৳{playground.night_price}/hr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Booking Widget */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Book a Slot</h2>

              {/* Sport Selection */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Sport</label>
                <select 
                  value={selectedSport} 
                  onChange={(e) => setSelectedSport(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Football">Football</option>
                  <option value="Cricket">Cricket</option>
                </select>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  min={new Date().toISOString().split('T')[0]} // Prevent past dates
                />
              </div>

              {/* Time Slots */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Available Slots</label>
                <div className="grid grid-cols-2 gap-2">
                  {availableSlots.map((slot, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 text-sm rounded border transition
                        ${selectedSlot === slot 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'}
                      `}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600">Total Price</span>
                  <span className="text-2xl font-bold text-gray-800">
                    ৳{playground.day_price} {/* We will make this dynamic based on time later */}
                  </span>
                </div>
                <button 
                  onClick={handleBooking}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
                >
                  Confirm Booking
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}