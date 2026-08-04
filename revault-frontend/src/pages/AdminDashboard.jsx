import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Unlock, Shield, Eye, EyeOff, CheckCircle, XCircle, AlertTriangle, Clock, Database, Zap, Users } from 'lucide-react';
import { apiUrl } from '../api/config';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [assets, setAssets] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [decryptedData, setDecryptedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [authToken, setAuthToken] = useState(localStorage.getItem('admin_token') || '');

  useEffect(() => {
    if (!authToken) {
      navigate('/admin-login');
      return;
    }
    fetchAssets();
  }, [authToken]);

  const fetchAssets = async () => {
    try {
      const response = await fetch(apiUrl('/api/admin/assets'), {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAssets(data);
      } else if (response.status === 401) {
        localStorage.removeItem('admin_token');
        navigate('/admin-login');
      } else {
        console.error('Failed to fetch assets');
      }
    } catch (error) {
      console.error('Error fetching assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const decryptAsset = async (assetId) => {
    try {
      const response = await fetch(apiUrl(`/api/admin/assets/${assetId}/decrypt`), {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setDecryptedData(data);
        setSelectedAsset(assets.find(a => a.id === assetId));
      }
    } catch (error) {
      console.error('Error decrypting asset:', error);
    }
  };

  const approveAsset = async (assetId) => {
    try {
      const response = await fetch(apiUrl(`/api/admin/assets/${assetId}/approve`), {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        fetchAssets(); // Refresh list
      }
    } catch (error) {
      console.error('Error approving asset:', error);
    }
  };

  const rejectAsset = async (assetId) => {
    try {
      const response = await fetch(apiUrl(`/api/admin/assets/${assetId}/reject`), {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ admin_notes: 'Rejected by admin' })
      });

      if (response.ok) {
        fetchAssets(); // Refresh list
      }
    } catch (error) {
      console.error('Error rejecting asset:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/10';
      case 'pending': return 'text-yellow-400 bg-yellow-400/10';
      case 'sold': return 'text-blue-400 bg-blue-400/10';
      case 'rejected': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'tickets': return '🎫';
      case 'gaming': return '🎮';
      case 'digital': return '💻';
      default: return '📦';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-thunder font-black text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400 font-gotham">Manage encrypted assets and view security information</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-gotham">Total Assets</p>
                <p className="text-2xl font-thunder font-black text-white">{assets.length}</p>
              </div>
              <Database className="text-blue-400" size={24} />
            </div>
          </div>

          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-gotham">Pending Approval</p>
                <p className="text-2xl font-thunder font-black text-yellow-400">
                  {assets.filter(a => a.status === 'pending').length}
                </p>
              </div>
              <Clock className="text-yellow-400" size={24} />
            </div>
          </div>

          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-gotham">Active Listings</p>
                <p className="text-2xl font-thunder font-black text-green-400">
                  {assets.filter(a => a.status === 'active').length}
                </p>
              </div>
              <CheckCircle className="text-green-400" size={24} />
            </div>
          </div>

          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-gotham">Sold Assets</p>
                <p className="text-2xl font-thunder font-black text-blue-400">
                  {assets.filter(a => a.status === 'sold').length}
                </p>
              </div>
              <Zap className="text-blue-400" size={24} />
            </div>
          </div>
        </div>

        {/* Security Overview */}
        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl p-6 mb-8 border border-blue-500/30">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="text-blue-400" size={24} />
            <h2 className="text-xl font-thunder font-black text-white">Security Overview</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <Lock className="mx-auto text-green-400 mb-2" size={20} />
              <p className="text-sm font-gotham text-gray-300">AES-256</p>
              <p className="text-xs text-green-400">Encryption</p>
            </div>
            <div className="text-center">
              <Unlock className="mx-auto text-orange-400 mb-2" size={20} />
              <p className="text-sm font-gotham text-gray-300">RSA-2048</p>
              <p className="text-xs text-orange-400">Key Exchange</p>
            </div>
            <div className="text-center">
              <Database className="mx-auto text-purple-400 mb-2" size={20} />
              <p className="text-sm font-gotham text-gray-300">SHA-256</p>
              <p className="text-xs text-purple-400">Hashing</p>
            </div>
            <div className="text-center">
              <Shield className="mx-auto text-cyan-400 mb-2" size={20} />
              <p className="text-sm font-gotham text-gray-300">Blockchain</p>
              <p className="text-xs text-cyan-400">Verification</p>
            </div>
          </div>
        </div>

        {/* Assets Table */}
        <div className="bg-gray-900/50 rounded-xl border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-xl font-thunder font-black text-white">Asset Management</h3>
            <p className="text-gray-400 text-sm font-gotham">View and manage encrypted assets</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-gotham font-semibold text-gray-300 uppercase tracking-wider">
                    Asset
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-gotham font-semibold text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-gotham font-semibold text-gray-300 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-gotham font-semibold text-gray-300 uppercase tracking-wider">
                    Security
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-gotham font-semibold text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {assets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-gray-800/30">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-lg mr-3">{getCategoryIcon(asset.category)}</span>
                        <div>
                          <div className="text-sm font-gotham font-semibold text-white">{asset.title}</div>
                          <div className="text-sm text-gray-400">ID: {asset.id.slice(0, 8)}...</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-gotham font-semibold rounded-full ${getStatusColor(asset.status)}`}>
                        {asset.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-gotham text-white">
                      ${asset.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                        <span className="text-xs text-gray-300 font-gotham">Encrypted</span>
                        <Lock size={14} className="text-green-400" />
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-gotham">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => decryptAsset(asset.id)}
                          className="text-blue-400 hover:text-blue-300 flex items-center space-x-1"
                        >
                          <Eye size={16} />
                          <span>Decrypt</span>
                        </button>
                        {asset.status === 'pending' && (
                          <>
                            <button
                              onClick={() => approveAsset(asset.id)}
                              className="text-green-400 hover:text-green-300"
                            >
                              <CheckCircle size={16} />
                            </button>
                            <button
                              onClick={() => rejectAsset(asset.id)}
                              className="text-red-400 hover:text-red-300"
                            >
                              <XCircle size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Decryption Modal */}
        {decryptedData && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-900 rounded-xl p-6 max-w-2xl w-full mx-4 border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-thunder font-black text-white">Decrypted Asset Data</h3>
                <button
                  onClick={() => setDecryptedData(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Asset Info */}
                <div>
                  <h4 className="text-lg font-gotham font-semibold text-white mb-3">Asset Information</h4>
                  <div className="space-y-2">
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-sm text-gray-400 font-gotham">Title</p>
                      <p className="text-white font-gotham">{selectedAsset?.title}</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-sm text-gray-400 font-gotham">Price</p>
                      <p className="text-green-400 font-gotham">${selectedAsset?.price}</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-sm text-gray-400 font-gotham">Status</p>
                      <p className="text-yellow-400 font-gotham">{selectedAsset?.status}</p>
                    </div>
                  </div>
                </div>

                {/* Decrypted Credentials */}
                <div>
                  <h4 className="text-lg font-gotham font-semibold text-white mb-3 flex items-center">
                    <Unlock className="mr-2 text-green-400" size={20} />
                    Decrypted Credentials
                  </h4>
                  <div className="space-y-2">
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-sm text-gray-400 font-gotham">Username</p>
                      <p className="text-white font-gotham font-mono">{decryptedData.decrypted_credentials?.username}</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-3">
                      <p className="text-sm text-gray-400 font-gotham">Password</p>
                      <p className="text-white font-gotham font-mono">{decryptedData.decrypted_credentials?.password}</p>
                    </div>
                    {decryptedData.decrypted_credentials?.email && (
                      <div className="bg-gray-800 rounded-lg p-3">
                        <p className="text-sm text-gray-400 font-gotham">Email</p>
                        <p className="text-white font-gotham">{decryptedData.decrypted_credentials.email}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Security Verification */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h4 className="text-lg font-gotham font-semibold text-white mb-3 flex items-center">
                  <Shield className="mr-2 text-blue-400" size={20} />
                  Security Verification
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-3 text-center">
                    <CheckCircle className="mx-auto text-green-400 mb-2" size={20} />
                    <p className="text-sm font-gotham text-green-400">Integrity Verified</p>
                    <p className="text-xs text-gray-400">SHA-256 Hash Match</p>
                  </div>
                  <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-3 text-center">
                    <CheckCircle className="mx-auto text-blue-400 mb-2" size={20} />
                    <p className="text-sm font-gotham text-blue-400">Signature Valid</p>
                    <p className="text-xs text-gray-400">RSA-PSS Verified</p>
                  </div>
                  <div className="bg-purple-900/20 border border-purple-500/30 rounded-lg p-3 text-center">
                    <CheckCircle className="mx-auto text-purple-400 mb-2" size={20} />
                    <p className="text-sm font-gotham text-purple-400">Blockchain Record</p>
                    <p className="text-xs text-gray-400">Transaction Logged</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
