import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addListing } from '../../../store/slices/listingsSlice';
import { addNotification } from '../../../store/slices/notificationsSlice';
import { Upload, Image, Lock, Shield, DollarSign, FileText, Tag } from 'lucide-react';

const SellPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: 'tickets',
    imagePreview: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imagePreview: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }

    setIsSubmitting(true);

    // Simulate encryption and blockchain recording
    setTimeout(() => {
      const newListing = {
        id: `listing-${Date.now()}`,
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        sellerRating: user.rating || 0,
        sellerId: user.id,
        sellerName: user.name,
        imageUrl: formData.imagePreview || 'https://via.placeholder.com/400/06B6D4/FFFFFF?text=New+Asset',
        encrypted: true,
        verificationHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        blockchainRecord: `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`,
      };

      dispatch(addListing(newListing));
      dispatch(addNotification({
        type: 'success',
        message: 'Asset Listed Successfully',
        description: 'Your asset has been encrypted and added to the marketplace',
      }));

      setIsSubmitting(false);
      navigate('/');
    }, 2000);
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700 text-center">
          <Shield className="text-cyan-400 mx-auto mb-4" size={64} />
          <h2 className="text-2xl font-bold text-white mb-4">Authentication Required</h2>
          <p className="text-gray-400 mb-6">You must be logged in to list assets for sale</p>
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

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
        <div className="flex items-center space-x-3 mb-6">
          <Upload className="text-cyan-400" size={32} />
          <h2 className="text-3xl font-bold text-cyan-400">List Your Asset</h2>
        </div>
        <p className="text-gray-400 mb-8">
          Upload your digital asset for secure, encrypted resale on the marketplace
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2 font-semibold flex items-center">
                <FileText className="mr-2" size={18} />
                Asset Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                placeholder="e.g., Concert Ticket: Taylor Swift"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2 font-semibold flex items-center">
                <FileText className="mr-2" size={18} />
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                placeholder="Provide detailed information about your asset..."
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-semibold flex items-center">
                <Tag className="mr-2" size={18} />
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                required
              >
                <option value="tickets">Event Tickets</option>
                <option value="gaming">Gaming Accounts</option>
                <option value="digital">Digital Content</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-semibold flex items-center">
                <DollarSign className="mr-2" size={18} />
                Price (USD)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0.01"
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                placeholder="0.00"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-300 mb-2 font-semibold flex items-center">
                <Image className="mr-2" size={18} />
                Asset Image
              </label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-cyan-500 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {formData.imagePreview ? (
                    <div>
                      <img
                        src={formData.imagePreview}
                        alt="Preview"
                        className="max-h-48 mx-auto rounded-lg mb-3"
                      />
                      <p className="text-cyan-400 text-sm">Click to change image</p>
                    </div>
                  ) : (
                    <div>
                      <Upload className="text-gray-500 mx-auto mb-3" size={48} />
                      <p className="text-gray-400">Click to upload asset image</p>
                      <p className="text-gray-500 text-sm mt-2">PNG, JPG up to 10MB</p>
                    </div>
                  )}
                </label>
              </div>
            </div>
          </div>

          <div className="bg-gray-700 p-6 rounded-lg border border-gray-600">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <Lock className="mr-2 text-cyan-400" size={20} />
              Security Features
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <Shield className="text-green-400 flex-shrink-0 mt-0.5" size={16} />
                <div>
                  <p className="text-white font-semibold">AES-256 Encryption</p>
                  <p className="text-gray-400">Your asset will be encrypted before listing</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="text-green-400 flex-shrink-0 mt-0.5" size={16} />
                <div>
                  <p className="text-white font-semibold">Blockchain Verification</p>
                  <p className="text-gray-400">Transaction recorded on blockchain for transparency</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="text-green-400 flex-shrink-0 mt-0.5" size={16} />
                <div>
                  <p className="text-white font-semibold">Digital Signature</p>
                  <p className="text-gray-400">Cryptographic signature ensures authenticity</p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-cyan-600 text-white py-4 rounded-lg font-semibold hover:bg-cyan-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-lg"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Encrypting & Listing...</span>
              </>
            ) : (
              <>
                <Upload size={20} />
                <span>List Asset on Marketplace</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SellPage;
