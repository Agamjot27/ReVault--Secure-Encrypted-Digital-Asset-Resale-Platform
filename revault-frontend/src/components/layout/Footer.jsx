import React from 'react';
import { Shield, Lock, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start space-x-3">
            <Shield className="text-cyan-400 flex-shrink-0" size={24} />
            <div>
              <h3 className="text-white font-semibold mb-2">End-to-End Encryption</h3>
              <p className="text-gray-400 text-sm">
                All assets are encrypted using AES-256 encryption before transfer
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Lock className="text-cyan-400 flex-shrink-0" size={24} />
            <div>
              <h3 className="text-white font-semibold mb-2">Blockchain Verified</h3>
              <p className="text-gray-400 text-sm">
                Every transaction is recorded on the blockchain for transparency
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <Award className="text-cyan-400 flex-shrink-0" size={24} />
            <div>
              <h3 className="text-white font-semibold mb-2">Verified Sellers</h3>
              <p className="text-gray-400 text-sm">
                Multi-level verification ensures trustworthy transactions
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
          <p>&copy; 2024 ReVault. All rights reserved. Secure Digital Asset Marketplace.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
