import React, { useState } from 'react';
import { Search, Bell, ShoppingCart, User, Shield, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Shuffle from '../effects/Shuffle';

const Navigation = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notifications] = useState(3); // Mock notification count
  const [cartItems] = useState(2); // Mock cart count

  return (
    <nav className="bg-black/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo - Left */}
          <div className="flex items-center">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="text-white" size={20} />
              </div>
              <Shuffle
                text="ReVault"
                className="font-thunder text-xl font-black text-white hidden sm:block"
                shuffleDirection="right"
                duration={0.3}
                animationMode="evenodd"
                shuffleTimes={1}
                ease="power3.out"
                stagger={0.02}
                threshold={0.1}
                triggerOnce={true}
                triggerOnHover={true}
                tag="span"
                style={{
                  fontFamily: '"Thunder", "Inter", sans-serif',
                  fontWeight: '900'
                }}
              />
            </button>
          </div>

          {/* Search Bar - Center */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search encrypted assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-gotham"
              />
            </div>
          </div>

          {/* User Actions - Right */}
          <div className="flex items-center space-x-4">
            
            {/* Security Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-green-500/10 border border-green-500/30 rounded-lg">
              <Shield size={16} className="text-green-400" />
              <span className="text-green-400 text-sm font-gotham font-medium">Secure</span>
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
              <Bell size={20} />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-gotham font-bold">
                  {notifications}
                </span>
              )}
            </button>

            {/* Cart */}
            <button 
              onClick={() => navigate('/cart')}
              className="relative p-2 text-gray-300 hover:text-white transition-colors"
            >
              <ShoppingCart size={20} />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-gotham font-bold">
                  {cartItems}
                </span>
              )}
            </button>

            {/* User Account */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => navigate('/vault')}
                className="hidden sm:block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-gotham font-semibold transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
              >
                My Vault
              </button>
              <button className="p-2 text-gray-300 hover:text-white transition-colors">
                <User size={20} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search encrypted assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-gotham"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => navigate('/vault')}
                className="text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-all font-gotham"
              >
                My Vault
              </button>
              <button 
                onClick={() => navigate('/profile')}
                className="text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-all font-gotham"
              >
                Profile
              </button>
              <button 
                onClick={() => navigate('/settings')}
                className="text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-all font-gotham"
              >
                Settings
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
