import React, { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold">Profil Saya</h1>
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Profile Header */}
          <div className="flex items-center mb-8 pb-8 border-b">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-4xl font-bold mr-6">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-gray-600 capitalize">{user.role}</p>
              <p className="text-sm text-gray-500 mt-1">Member sejak {new Date(user.createdAt).toLocaleDateString('id-ID')}</p>
            </div>
          </div>

          {/* Profile Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Email */}
            <div>
              <label className="block text-gray-600 font-semibold mb-2">
                <FiMail className="inline mr-2" /> Email
              </label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded">{user.email}</p>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-600 font-semibold mb-2">
                <FiPhone className="inline mr-2" /> Nomor Telepon
              </label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded">{user.phone}</p>
            </div>

            {/* City */}
            <div>
              <label className="block text-gray-600 font-semibold mb-2">
                <FiMapPin className="inline mr-2" /> Kota
              </label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded">{user.address?.city || 'Belum diatur'}</p>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-gray-600 font-semibold mb-2">Rating</label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded">⭐ {user.averageRating || 0} ({user.totalRatings || 0} rating)</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              Edit Profil
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
            >
              <FiLogOut /> Logout
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 text-sm mb-2">Total Pesanan</p>
            <p className="text-3xl font-bold text-green-600">25</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 text-sm mb-2">Saldo Dompet</p>
            <p className="text-3xl font-bold text-blue-600">Rp 150.000</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-gray-600 text-sm mb-2">Referral Points</p>
            <p className="text-3xl font-bold text-orange-600">320</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
