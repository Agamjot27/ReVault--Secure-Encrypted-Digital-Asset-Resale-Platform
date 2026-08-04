import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Notification from './components/common/Notification';
import HomePage from './pages/HomePage';
import AuthPage from './features/auth/components/AuthPage';
import MarketplacePage from './features/marketplace/components/MarketplacePage';
import SellPage from './features/marketplace/components/SellPage';
import ListAssetPage from './pages/ListAssetPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import ProfilePage from './features/user-profile/components/ProfilePage';
import TransactionsPage from './pages/TransactionsPage';
import './index.css';

const AppContent = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans flex flex-col">
      {!isHomePage && <Navbar />}
      <Notification />
      
      <main className={isHomePage ? '' : 'flex-1'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/marketplace" element={<MarketplacePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/list-asset" element={<ListAssetPage />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
        </Routes>
      </main>

      {!isHomePage && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <AppContent />
      </Router>
    </Provider>
  );
};

export default App;
