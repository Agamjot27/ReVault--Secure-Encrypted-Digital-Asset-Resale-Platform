import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Modal from '../../../components/common/Modal';
import PurchaseFlow from './PurchaseFlow';
import { Lock, Star, Shield, User, ExternalLink, X, Check, Phone } from 'lucide-react';

const ListingDetailModal = ({ listing, onClose }) => {
  const [showPurchaseFlow, setShowPurchaseFlow] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const getCategoryColors = (category) => {
    const colorMap = {
      'tickets': {
        primary: '#22c55e',
        secondary: '#16a34a',
        accent: 'rgba(34, 197, 94, 0.1)',
        border: 'rgba(34, 197, 94, 0.3)'
      },
      'gaming': {
        primary: '#f97316',
        secondary: '#ea580c',
        accent: 'rgba(249, 115, 22, 0.1)',
        border: 'rgba(249, 115, 22, 0.3)'
      },
      'digital': {
        primary: '#3b82f6',
        secondary: '#2563eb',
        accent: 'rgba(59, 130, 246, 0.1)',
        border: 'rgba(59, 130, 246, 0.3)'
      }
    };
    return colorMap[category] || colorMap['digital'];
  };

  const categoryColors = getCategoryColors(listing.category);

  const handlePurchase = () => {
    if (!isAuthenticated) {
      navigate('/auth');
      onClose();
      return;
    }
    setShowPurchaseFlow(true);
  };

  if (showPurchaseFlow) {
    return (
      <PurchaseFlow
        listing={listing}
        onClose={() => {
          setShowPurchaseFlow(false);
          onClose();
        }}
        onBack={() => setShowPurchaseFlow(false)}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-thunder font-black text-white">Asset Details</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Column - Image & Security */}
            <div className="space-y-6">
              
              {/* Asset Image */}
              <div className="relative">
                <img
                  src={listing.imageUrl}
                  alt={listing.title}
                  className="w-full aspect-square object-cover rounded-xl border border-gray-700"
                />
                {listing.encrypted && (
                  <div 
                    className="absolute top-4 right-4 text-white px-3 py-1.5 rounded-full text-sm font-gotham font-semibold flex items-center space-x-2"
                    style={{
                      backgroundColor: categoryColors.primary,
                      boxShadow: `0 2px 8px ${categoryColors.primary}40`
                    }}
                  >
                    <Lock size={14} />
                    <span>Encrypted Asset</span>
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-gotham font-semibold">
                  Most Popular
                </div>
              </div>

              {/* Security Information Card */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h4 className="font-gotham font-semibold mb-4 flex items-center" style={{ color: categoryColors.primary }}>
                  <Shield className="mr-2" size={18} />
                  Security Information
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-gotham">Encryption:</span>
                    <span className="text-white font-mono font-semibold">AES-256</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-gotham">Hash:</span>
                    <span className="text-white font-mono text-sm truncate max-w-[200px]" title={listing.verificationHash}>
                      {listing.verificationHash?.substring(0, 20)}...
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-gotham">Blockchain:</span>
                    <a
                      href={`https://etherscan.io/tx/${listing.blockchainRecord}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 font-mono text-sm transition-colors"
                      style={{ color: categoryColors.primary }}
                      onMouseEnter={(e) => e.target.style.color = categoryColors.secondary}
                      onMouseLeave={(e) => e.target.style.color = categoryColors.primary}
                    >
                      <span>0x3456...7890</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Details & Purchase */}
            <div className="space-y-6">
              
              {/* Title & Description */}
              <div>
                <h1 className="text-3xl font-thunder font-black text-white mb-3">{listing.title}</h1>
                <p className="text-gray-300 font-gotham leading-relaxed">{listing.description}</p>
              </div>

              {/* Price & Purchase Buttons */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <div className="flex items-baseline space-x-2 mb-6">
                  <span className="text-4xl font-thunder font-black text-white">${listing.price.toFixed(2)}</span>
                  <span className="text-gray-400 font-gotham">/asset</span>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handlePurchase}
                    className="flex-1 text-white py-3 px-6 rounded-xl font-gotham font-bold transition-all duration-300 shadow-lg"
                    style={{
                      backgroundColor: categoryColors.primary,
                      boxShadow: `0 4px 14px 0 ${categoryColors.primary}40`
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = categoryColors.secondary;
                      e.target.style.boxShadow = `0 6px 20px 0 ${categoryColors.primary}60`;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = categoryColors.primary;
                      e.target.style.boxShadow = `0 4px 14px 0 ${categoryColors.primary}40`;
                    }}
                  >
                    Purchase Now
                  </button>
                  
                  <button
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 px-6 rounded-xl font-gotham font-semibold transition-colors border border-gray-600"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              {/* Core Features */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h3 className="text-white font-thunder font-black text-lg mb-4">Core Features</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Check className="text-green-400 flex-shrink-0" size={16} />
                    <span className="text-gray-300 font-gotham">Military-grade AES-256 encryption</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="text-green-400 flex-shrink-0" size={16} />
                    <span className="text-gray-300 font-gotham">Blockchain verified authenticity</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="text-green-400 flex-shrink-0" size={16} />
                    <span className="text-gray-300 font-gotham">Instant secure transfer</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="text-green-400 flex-shrink-0" size={16} />
                    <span className="text-gray-300 font-gotham">24/7 fraud protection</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="text-green-400 flex-shrink-0" size={16} />
                    <span className="text-gray-300 font-gotham">Lifetime ownership guarantee</span>
                  </div>
                </div>
              </div>

              {/* Seller Information */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                <h4 className="text-white font-gotham font-semibold mb-4 flex items-center">
                  <User className="mr-2" size={18} />
                  Seller Information
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-gotham">Name:</span>
                    <span className="text-white font-gotham font-semibold">{listing.sellerName}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-gotham">Rating:</span>
                    <div className="flex items-center space-x-1">
                      <Star className="text-yellow-400 fill-current" size={16} />
                      <span className="text-white font-gotham font-semibold">{listing.sellerRating} / 5</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-gotham">Verification:</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-400 font-gotham font-semibold">Level 3 Verified</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact & Close */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-gray-400 font-gotham">
                  <Phone size={16} />
                  <span className="underline cursor-pointer hover:text-white transition-colors">Contact For Custom</span>
                </div>
                
                <button
                  onClick={onClose}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-xl font-gotham font-semibold transition-colors"
                >
                  Close
                </button>
              </div>

              {/* Security Notice */}
              <div className="bg-blue-900/20 border border-blue-600/30 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <Lock className="text-blue-400 flex-shrink-0 mt-0.5" size={16} />
                  <p className="text-blue-200 font-gotham text-sm">
                    This asset is encrypted and will only be revealed after secure payment completion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailModal;
