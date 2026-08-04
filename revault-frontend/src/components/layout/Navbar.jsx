import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { Shield, Home, Upload, User, History, LogOut, LogIn, Search, Bell, ShoppingCart, Menu, X } from 'lucide-react';
import Shuffle from '../effects/Shuffle';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notifications] = useState(3); // Mock notification count
  const [cartItems] = useState(2); // Mock cart count

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo - Left */}
          <div className="flex items-center">
            <Link 
              to="/"
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="text-white" size={20} />
              </div>
              <Shuffle
                text="ReVault"
                className="font-thunder text-xl font-black text-white"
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
            </Link>
          </div>

          {/* Navigation Links - Center */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-gotham font-medium transition-all ${
                isActive('/') 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              to="/marketplace"
              className={`font-gotham font-medium transition-all ${
                isActive('/marketplace') 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Marketplace
            </Link>
            <Link
              to="/list-asset"
              className={`font-gotham font-medium transition-all ${
                isActive('/list-asset') 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              List Asset
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/admin-login"
                  className={`font-gotham font-medium transition-all ${
                    isActive('/admin-login') 
                      ? 'text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Admin Dashboard
                </Link>
                <Link
                  to="/transactions"
                  className={`font-gotham font-medium transition-all ${
                    isActive('/transactions') 
                      ? 'text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Transactions
                </Link>
              </>
            )}
          </div>

          {/* User Actions - Right */}
          <div className="flex items-center">
            
            {/* Security Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-full mr-6">
              <Shield size={14} className="text-green-400" />
              <span className="text-green-400 text-xs font-gotham font-medium">Secure</span>
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors mr-6">
              <Bell size={18} />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-gotham font-bold text-[10px]">
                  {notifications}
                </span>
              )}
            </button>

            {/* Cart */}
            <button 
              onClick={() => navigate('/cart')}
              className="relative p-2 text-gray-400 hover:text-white transition-colors mr-12"
            >
              <ShoppingCart size={18} />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-gotham font-bold text-[10px]">
                  {cartItems}
                </span>
              )}
            </button>

            {/* User Account */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    className="text-gray-400 hover:text-white font-gotham font-medium transition-all"
                  >
                    My Vault
                  </Link>
                  <button 
                    onClick={() => dispatch(logout())}
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-full font-gotham font-medium transition-all text-sm"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/auth"
                    className="text-gray-400 hover:text-white font-gotham font-medium transition-all"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/auth"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-gotham font-medium transition-all text-sm"
                  >
                    Join Now
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <div className="flex flex-col space-y-3">
              <Link 
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className={`text-left px-4 py-2 rounded-lg transition-all font-gotham ${
                  isActive('/') 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/marketplace"
                onClick={() => setIsMenuOpen(false)}
                className={`text-left px-4 py-2 rounded-lg transition-all font-gotham ${
                  isActive('/marketplace') 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                Marketplace
              </Link>
              <Link 
                to="/list-asset"
                onClick={() => setIsMenuOpen(false)}
                className={`text-left px-4 py-2 rounded-lg transition-all font-gotham ${
                  isActive('/list-asset') 
                    ? 'text-white bg-gray-800' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                List Asset
              </Link>
              {isAuthenticated && (
                <>
                  <Link 
                    to="/transactions"
                    onClick={() => setIsMenuOpen(false)}
                    className={`text-left px-4 py-2 rounded-lg transition-all font-gotham ${
                      isActive('/transactions') 
                        ? 'text-white bg-gray-800' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    Transactions
                  </Link>
                  <Link 
                    to="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-left px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-all font-gotham"
                  >
                    My Vault
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
