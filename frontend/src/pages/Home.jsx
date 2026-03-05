import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTrendingUp, FiMapPin, FiShoppingBag, FiTool, FiDollarSign } from 'react-icons/fi';

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const services = [
    {
      id: 1,
      name: 'GoRide',
      icon: <FiMapPin size={40} />,
      description: 'Pesan kendaraan dengan harga terjangkau',
      color: 'from-red-500 to-red-600',
      path: '/ride'
    },
    {
      id: 2,
      name: 'GoFood',
      icon: <FiShoppingBag size={40} />,
      description: 'Pesan makanan dari restoran favorit',
      color: 'from-orange-500 to-orange-600',
      path: '/food'
    },
    {
      id: 3,
      name: 'GoShop',
      icon: <FiShoppingBag size={40} />,
      description: 'Belanja produk kebutuhan sehari-hari',
      color: 'from-blue-500 to-blue-600',
      path: '/shop'
    },
    {
      id: 4,
      name: 'GoServices',
      icon: <FiTool size={40} />,
      description: 'Layanan jasa profesional terpercaya',
      color: 'from-purple-500 to-purple-600',
      path: '/services'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">GOONAB</h1>
          <p className="text-green-100">Selamat datang, {user.name}!</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Services Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Layanan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(service => (
              <div
                key={service.id}
                onClick={() => navigate(service.path)}
                className={`bg-gradient-to-br ${service.color} text-white rounded-lg p-6 cursor-pointer hover:shadow-lg transform hover:scale-105 transition`}
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                <p className="text-sm opacity-90">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-blue-50 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Perjalanan</p>
                <p className="text-3xl font-bold text-blue-600">12</p>
              </div>
              <FiTrendingUp size={40} className="text-blue-600" />
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Rating Anda</p>
                <p className="text-3xl font-bold text-green-600">4.8 ⭐</p>
              </div>
              <FiTrendingUp size={40} className="text-green-600" />
            </div>
          </div>

          <div className="bg-orange-50 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Saldo Dompet</p>
                <p className="text-3xl font-bold text-orange-600">Rp 150.000</p>
              </div>
              <FiDollarSign size={40} className="text-orange-600" />
            </div>
          </div>
        </div>

        {/* Promotions */}
        <div className="bg-gradient-to-r from-yellow-400 to-red-500 text-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">🎉 Promo Spesial</h3>
          <p className="mb-4">Dapatkan diskon 30% untuk GoRide hari ini!</p>
          <button className="bg-white text-red-500 font-bold py-2 px-6 rounded-lg hover:bg-gray-100">
            Gunakan Promo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
