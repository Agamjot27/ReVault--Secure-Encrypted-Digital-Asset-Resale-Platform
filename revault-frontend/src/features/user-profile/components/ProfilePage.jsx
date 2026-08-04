import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { User, Star, Shield, Mail, Phone, CheckCircle, Award, TrendingUp, ShoppingBag } from 'lucide-react';

const ProfilePage = () => {
  const { user, isAuthenticated, verificationLevel } = useSelector((state) => state.auth);
  const { transactions } = useSelector((state) => state.transactions);
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700 text-center">
          <User className="text-cyan-400 mx-auto mb-4" size={64} />
          <h2 className="text-2xl font-bold text-white mb-4">Authentication Required</h2>
          <p className="text-gray-400 mb-6">Please log in to view your profile</p>
          <button
            onClick={() => navigate('/auth')}
            className="bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-700 transition-colors"
          >
            Login / Register
          </button>
        </div>
      </div>
    );
  }

  const verificationLevels = [
    { level: 1, label: 'Email Verified', icon: Mail, color: 'text-blue-400' },
    { level: 2, label: 'Phone Verified', icon: Phone, color: 'text-green-400' },
    { level: 3, label: 'KYC Verified', icon: Shield, color: 'text-cyan-400' },
  ];

  const stats = [
    { label: 'Total Purchases', value: transactions.length, icon: ShoppingBag, color: 'text-cyan-400' },
    { label: 'Total Spent', value: `$${transactions.reduce((sum, tx) => sum + tx.amount, 0).toFixed(2)}`, icon: TrendingUp, color: 'text-green-400' },
    { label: 'Seller Rating', value: user.rating ? `${user.rating}/5` : 'N/A', icon: Star, color: 'text-yellow-400' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700">
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="text-white" size={48} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
              <p className="text-gray-400 text-sm">{user.email}</p>
            </div>

            <div className="space-y-4">
              <div className="border-t border-gray-700 pt-4">
                <h3 className="text-white font-semibold mb-3 flex items-center">
                  <Shield className="mr-2 text-cyan-400" size={18} />
                  Verification Status
                </h3>
                <div className="space-y-2">
                  {verificationLevels.map((item) => (
                    <div
                      key={item.level}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        verificationLevel >= item.level
                          ? 'bg-gray-700 border border-gray-600'
                          : 'bg-gray-900 border border-gray-800'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <item.icon
                          className={verificationLevel >= item.level ? item.color : 'text-gray-600'}
                          size={16}
                        />
                        <span
                          className={verificationLevel >= item.level ? 'text-white' : 'text-gray-600'}
                        >
                          {item.label}
                        </span>
                      </div>
                      {verificationLevel >= item.level && (
                        <CheckCircle className="text-green-400" size={16} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {user.rating > 0 && (
                <div className="border-t border-gray-700 pt-4">
                  <h3 className="text-white font-semibold mb-3 flex items-center">
                    <Award className="mr-2 text-yellow-400" size={18} />
                    Seller Rating
                  </h3>
                  <div className="flex items-center justify-center space-x-2 p-4 bg-gray-700 rounded-lg">
                    <Star className="text-yellow-400" size={32} fill="currentColor" />
                    <span className="text-3xl font-bold text-white">{user.rating}</span>
                    <span className="text-gray-400">/ 5</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats and Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={stat.color} size={24} />
                </div>
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Recent Transactions */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700">
            <h3 className="text-xl font-bold text-cyan-400 mb-4">Recent Transactions</h3>
            {transactions.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingBag className="text-gray-600 mx-auto mb-3" size={48} />
                <p className="text-gray-400">No transactions yet</p>
                <button
                  onClick={() => navigate('/')}
                  className="mt-4 text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  Browse Marketplace
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.slice(0, 5).map((tx) => (
                  <div
                    key={tx.id}
                    className="flex items-center justify-between p-4 bg-gray-700 rounded-lg border border-gray-600 hover:border-cyan-500 transition-colors cursor-pointer"
                    onClick={() => navigate('/transactions')}
                  >
                    <div className="flex-1">
                      <p className="text-white font-semibold mb-1">{tx.listingTitle}</p>
                      <p className="text-gray-400 text-sm">
                        {new Date(tx.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-cyan-400 font-bold">${tx.amount.toFixed(2)}</p>
                      <div className="flex items-center space-x-1 text-green-400 text-xs">
                        <CheckCircle size={12} />
                        <span>Completed</span>
                      </div>
                    </div>
                  </div>
                ))}
                {transactions.length > 5 && (
                  <button
                    onClick={() => navigate('/transactions')}
                    className="w-full text-cyan-400 hover:text-cyan-300 font-semibold py-2"
                  >
                    View All Transactions
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Account Security */}
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700">
            <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center">
              <Shield className="mr-2" size={24} />
              Account Security
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <div>
                  <p className="text-white font-semibold">Two-Factor Authentication</p>
                  <p className="text-gray-400 text-sm">Add an extra layer of security</p>
                </div>
                <button className="bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-cyan-700 transition-colors">
                  Enable
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <div>
                  <p className="text-white font-semibold">Password</p>
                  <p className="text-gray-400 text-sm">Last changed 30 days ago</p>
                </div>
                <button className="bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-500 transition-colors">
                  Change
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
