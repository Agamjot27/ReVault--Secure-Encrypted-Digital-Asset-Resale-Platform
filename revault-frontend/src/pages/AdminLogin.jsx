import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Shield, Eye, AlertCircle, CheckCircle } from 'lucide-react';
import { apiUrl } from '../api/config';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: 'admin',
    password: 'secure_admin_password_2024'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(apiUrl('/api/auth/admin/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('admin_token', data.access_token);
        navigate('/admin');
      } else {
        setError(data.detail || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-700">

          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-blue-400" size={32} />
            </div>
            <h1 className="text-2xl font-thunder font-black text-white mb-2">Admin Access</h1>
            <p className="text-gray-400 font-gotham text-sm">
              Access encrypted asset management and security controls
            </p>
          </div>

          {/* Demo Credentials */}
          <div className="bg-blue-900/20 border border-blue-600/30 rounded-xl p-4 mb-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="text-blue-400 flex-shrink-0 mt-0.5" size={16} />
              <div>
                <p className="text-blue-200 font-gotham text-sm mb-2">
                  <strong>🔐 Demo Credentials:</strong>
                </p>
                <div className="text-blue-200 font-gotham text-xs space-y-1">
                  <p><strong>Email:</strong> admin@revault-demo.local</p>
                  <p><strong>Password:</strong> admin123</p>
                </div>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-gotham font-semibold text-gray-300 mb-2">
                Username
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 font-gotham"
                placeholder="admin"
              />
            </div>

            <div>
              <label className="block text-sm font-gotham font-semibold text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 font-gotham"
                placeholder="Enter admin password"
              />
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-3">
                <p className="text-red-400 text-sm font-gotham">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white py-3 px-6 rounded-xl font-gotham font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Lock size={18} />
                  <span>Access Admin Dashboard</span>
                </>
              )}
            </button>
          </form>

          {/* Security Features */}
          <div className="mt-8 pt-6 border-t border-gray-700">
            <h3 className="text-lg font-gotham font-semibold text-white mb-4">Admin Capabilities</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-400" size={16} />
                <span className="text-gray-300 font-gotham text-sm">View encrypted asset data</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-400" size={16} />
                <span className="text-gray-300 font-gotham text-sm">Decrypt credentials for verification</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-400" size={16} />
                <span className="text-gray-300 font-gotham text-sm">Approve/reject asset listings</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="text-green-400" size={16} />
                <span className="text-gray-300 font-gotham text-sm">Manage user accounts</span>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-white font-gotham text-sm transition-colors"
            >
              ← Back to Marketplace
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
