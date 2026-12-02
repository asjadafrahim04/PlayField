import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api/axios';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // New states for editing
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', phone: '' });
  const [updateMessage, setUpdateMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/profile');
        setProfile(response.data);
        setEditForm({ name: response.data.name, phone: response.data.phone });
      } catch (err) {
        setError('Failed to load profile. Please log in again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleEditClick = () => {
    setIsEditing(true);
    setUpdateMessage('');
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditForm({ name: profile.name, phone: profile.phone }); // Reset form
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await api.put('/auth/profile', editForm);
      
      // Update local state with the new data from backend
      setProfile(response.data.user);
      
      // Update localStorage so the sidebar reflects the new name
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      setIsEditing(false);
      setUpdateMessage('Profile updated successfully!');
      
      // Optional: reload the page to update the sidebar name immediately
      window.location.reload();
      
    } catch (err) {
      setError('Failed to update profile.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>

        {loading && <p className="text-gray-500">Loading profile...</p>}
        {error && <p className="text-red-500 font-medium bg-red-100 p-4 rounded-lg">{error}</p>}
        {updateMessage && <p className="text-green-600 font-medium bg-green-100 p-4 rounded-lg mb-4">{updateMessage}</p>}

        {!loading && profile && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-lg">
            
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
                  {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
                  <p className="text-gray-500">{profile.role}</p>
                </div>
              </div>
              
              {!isEditing && (
                <button 
                  onClick={handleEditClick}
                  className="text-blue-600 border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleUpdate} className="space-y-4 border-t pt-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input 
                    type="text" 
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input 
                    type="text" 
                    value={editForm.phone}
                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="flex gap-4 pt-2">
                  <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                    Save Changes
                  </button>
                  <button type="button" onClick={handleCancelEdit} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition">
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4 border-t pt-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Email</label>
                  <p className="text-gray-800 font-medium">{profile.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Phone</label>
                  <p className="text-gray-800 font-medium">{profile.phone}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}