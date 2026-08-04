import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess, registerSuccess } from '../../../store/slices/authSlice';
import { addNotification } from '../../../store/slices/notificationsSlice';
import { Mail, Lock, User, Phone, Shield, CheckCircle } from 'lucide-react';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  });
  const [verificationStep, setVerificationStep] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      // Mock login
      const user = {
        id: '1',
        email: formData.email,
        name: 'Demo User',
        isVerified: true,
        verificationLevel: 3,
        rating: 4.8,
      };
      dispatch(loginSuccess(user));
      dispatch(addNotification({
        type: 'success',
        message: 'Login Successful',
        description: 'Welcome back to ReVault!',
      }));
      navigate('/');
    } else {
      // Mock registration - start verification flow
      setVerificationStep(1);
    }
  };

  const completeVerification = () => {
    const user = {
      id: '1',
      email: formData.email,
      name: formData.name,
      phone: formData.phone,
      isVerified: true,
      verificationLevel: 3,
      rating: 0,
    };
    dispatch(registerSuccess(user));
    dispatch(addNotification({
      type: 'success',
      message: 'Registration Successful',
      description: 'Your account has been verified!',
    }));
    navigate('/');
  };

  if (verificationStep > 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
          <h2 className="text-3xl font-bold text-cyan-400 mb-6">Account Verification</h2>
          
          <div className="space-y-4 mb-8">
            {[
              { step: 1, label: 'Email Verification', icon: Mail },
              { step: 2, label: 'Phone Verification', icon: Phone },
              { step: 3, label: 'Identity Verification (KYC)', icon: Shield },
            ].map((item) => (
              <div
                key={item.step}
                className={`flex items-center space-x-4 p-4 rounded-lg border ${
                  verificationStep >= item.step
                    ? 'bg-cyan-900/30 border-cyan-600'
                    : 'bg-gray-700 border-gray-600'
                }`}
              >
                <item.icon
                  className={verificationStep >= item.step ? 'text-cyan-400' : 'text-gray-500'}
                  size={24}
                />
                <span className="flex-1 text-white font-semibold">{item.label}</span>
                {verificationStep > item.step && (
                  <CheckCircle className="text-green-400" size={24} />
                )}
                {verificationStep === item.step && (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-400"></div>
                )}
              </div>
            ))}
          </div>

          {verificationStep < 4 && (
            <button
              onClick={() => {
                if (verificationStep === 3) {
                  completeVerification();
                } else {
                  setVerificationStep(verificationStep + 1);
                }
              }}
              className="w-full bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 transition-colors"
            >
              {verificationStep === 3 ? 'Complete Verification' : 'Continue Verification'}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-gray-700">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">
          {isLogin ? 'Login' : 'Register'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-gray-300 mb-2 font-semibold">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                  placeholder="Enter your name"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-gray-300 mb-2 font-semibold">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-gray-300 mb-2 font-semibold">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                  placeholder="Enter your phone"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-gray-300 mb-2 font-semibold">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-cyan-400 hover:text-cyan-300 font-semibold"
          >
            {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
          </button>
        </div>

        {!isLogin && (
          <div className="mt-6 p-4 bg-gray-700 rounded-lg border border-gray-600">
            <p className="text-sm text-gray-300">
              <Shield className="inline text-cyan-400 mr-2" size={16} />
              Registration includes multi-level verification for secure transactions
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
