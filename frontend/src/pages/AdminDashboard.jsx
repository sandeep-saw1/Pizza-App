import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({});
  const [orders, setOrders] = useState([]);
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role === 'admin') {
      fetchDashboardData();
    }
  }, [user, activeTab]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, ordersRes, pizzasRes] = await Promise.all([
        axios.get('/api/admin/stats'),
        axios.get('/api/admin/orders'),
        axios.get('/api/pizzas')
      ]);

      setStats(statsRes.data);
      setOrders(ordersRes.data);
      setPizzas(pizzasRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/admin/orders/${orderId}`, { status: newStatus });
      fetchDashboardData();
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-100 to-orange-100">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="text-xl text-gray-700">Admin access required</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100">
        <div className="text-4xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
          <p className="text-xl text-gray-600">Welcome back, {user.name}! 👋</p>
        </motion.div>

        {/* Stats Overview */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid md:grid-cols-3 gap-6 mb-8"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
              <div className="text-4xl mb-2">📊</div>
              <h3 className="text-2xl font-bold text-gray-800">Total Orders</h3>
              <p className="text-4xl font-bold text-red-600">{stats.totalOrders}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
              <div className="text-4xl mb-2">👥</div>
              <h3 className="text-2xl font-bold text-gray-800">Total Users</h3>
              <p className="text-4xl font-bold text-green-600">{stats.totalUsers}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 text-center">
              <div className="text-4xl mb-2">💰</div>
              <h3 className="text-2xl font-bold text-gray-800">Total Revenue</h3>
              <p className="text-4xl font-bold text-blue-600">₹{stats.totalRevenue}</p>
            </div>
          </motion.div>
        )}

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-xl mb-8">
          <div className="flex overflow-x-auto">
            {['overview', 'orders', 'pizzas', 'users'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-4 font-bold text-lg transition-colors ${
                  activeTab === tab 
                    ? 'bg-red-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h3 className="text-3xl font-bold mb-6">Recent Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-4 text-left">Order ID</th>
                    <th className="p-4 text-left">Customer</th>
                    <th className="p-4 text-left">Amount</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order._id} className="border-b">
                      <td className="p-4">#{order._id.slice(-6)}</td>
                      <td className="p-4">{order.user?.name}</td>
                      <td className="p-4">₹{order.totalAmount}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <select 
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                          className="border rounded-lg px-3 py-1"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="preparing">Preparing</option>
                          <option value="out-for-delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Pizzas Tab */}
        {activeTab === 'pizzas' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-bold">Pizza Menu</h3>
              <button className="btn-primary">Add New Pizza</button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pizzas.map(pizza => (
                <div key={pizza._id} className="border rounded-2xl p-4">
                  <img src={pizza.image} alt={pizza.name} className="w-full h-32 object-cover rounded-lg mb-3"/>
                  <h4 className="font-bold text-lg">{pizza.name}</h4>
                  <p className="text-gray-600 text-sm mb-2">{pizza.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-red-600">₹{pizza.prices.medium}</span>
                    <button className="bg-gray-200 px-3 py-1 rounded-lg text-sm">Edit</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;