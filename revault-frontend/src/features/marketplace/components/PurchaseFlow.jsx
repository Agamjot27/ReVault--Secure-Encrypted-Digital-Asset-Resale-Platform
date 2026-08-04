import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Modal from '../../../components/common/Modal';
import { completeTransaction, startTransaction } from '../../../store/slices/transactionsSlice';
import { addNotification } from '../../../store/slices/notificationsSlice';
import { Lock, CreditCard, Key, CheckCircle, Shield, ArrowRight, Hash } from 'lucide-react';

const PurchaseFlow = ({ listing, onClose, onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const steps = [
    { id: 1, label: 'Payment', icon: CreditCard, description: 'Secure payment processing' },
    { id: 2, label: 'Encryption', icon: Lock, description: 'Generating encryption keys' },
    { id: 3, label: 'Verification', icon: Shield, description: 'Blockchain verification' },
    { id: 4, label: 'Transfer', icon: Key, description: 'Asset transfer & decryption' },
    { id: 5, label: 'Complete', icon: CheckCircle, description: 'Transaction complete' },
  ];

  const handlePayment = (e) => {
    e.preventDefault();
    
    // Start transaction
    dispatch(startTransaction({
      listingId: listing.id,
      listingTitle: listing.title,
      amount: listing.price,
      sellerId: listing.sellerId,
    }));

    // Simulate payment processing
    setTimeout(() => setCurrentStep(2), 1000);
    
    // Simulate encryption
    setTimeout(() => setCurrentStep(3), 2500);
    
    // Simulate blockchain verification
    setTimeout(() => setCurrentStep(4), 4000);
    
    // Simulate transfer
    setTimeout(() => setCurrentStep(5), 5500);
    
    // Complete transaction
    setTimeout(() => {
      const transactionHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      const decryptionKey = `${Math.random().toString(36).substr(2, 32).toUpperCase()}`;
      
      dispatch(completeTransaction({
        transactionHash,
        decryptionKey,
        blockchainRecord: transactionHash,
      }));
      
      dispatch(addNotification({
        type: 'success',
        message: 'Purchase Successful!',
        description: 'Asset has been securely transferred to your account',
      }));
      
      setTimeout(() => {
        onClose();
        navigate('/transactions');
      }, 2000);
    }, 7000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-2 font-semibold">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={paymentInfo.cardNumber}
                onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                required
                maxLength="19"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={paymentInfo.expiryDate}
                  onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                  required
                  maxLength="5"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">CVV</label>
                <input
                  type="text"
                  placeholder="123"
                  value={paymentInfo.cvv}
                  onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                  required
                  maxLength="4"
                />
              </div>
            </div>
            <div className="pt-4 border-t border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400">Total Amount:</span>
                <span className="text-3xl font-bold text-cyan-400">${listing.price.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="w-full bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Process Payment</span>
                <ArrowRight size={20} />
              </button>
              <button
                type="button"
                onClick={onBack}
                className="w-full mt-3 bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
              >
                Back to Details
              </button>
            </div>
          </form>
        );

      case 2:
        return (
          <div className="text-center py-8">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <Lock className="text-cyan-400 animate-pulse" size={64} />
                <div className="absolute inset-0 animate-ping">
                  <Lock className="text-cyan-400 opacity-30" size={64} />
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Generating Encryption Keys</h3>
            <p className="text-gray-400 mb-6">Creating secure AES-256 encryption for asset transfer...</p>
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div className="bg-cyan-500 h-full animate-progress" style={{ width: '60%' }}></div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center py-8">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <Shield className="text-green-400 animate-pulse" size={64} />
                <div className="absolute inset-0 animate-ping">
                  <Shield className="text-green-400 opacity-30" size={64} />
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Blockchain Verification</h3>
            <p className="text-gray-400 mb-6">Recording transaction on blockchain for transparency...</p>
            <div className="bg-gray-700 p-4 rounded-lg border border-gray-600 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Transaction Hash:</span>
                <span className="text-cyan-400 font-mono flex items-center">
                  <Hash size={14} className="mr-1" />
                  Generating...
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div className="bg-green-500 h-full animate-progress" style={{ width: '80%' }}></div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center py-8">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <Key className="text-yellow-400 animate-pulse" size={64} />
                <div className="absolute inset-0 animate-ping">
                  <Key className="text-yellow-400 opacity-30" size={64} />
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Transferring Asset</h3>
            <p className="text-gray-400 mb-6">Securely transferring encrypted asset to your account...</p>
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div className="bg-yellow-500 h-full animate-progress" style={{ width: '95%' }}></div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="text-center py-8">
            <div className="mb-6 flex justify-center">
              <CheckCircle className="text-green-400" size={80} />
            </div>
            <h3 className="text-3xl font-bold text-white mb-3">Purchase Complete!</h3>
            <p className="text-gray-400 mb-6">Your asset has been securely transferred</p>
            <div className="bg-gray-700 p-6 rounded-lg border border-gray-600 space-y-3 text-left">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Asset:</span>
                <span className="text-white font-semibold">{listing.title}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Amount Paid:</span>
                <span className="text-cyan-400 font-bold">${listing.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Status:</span>
                <span className="text-green-400 font-semibold flex items-center">
                  <CheckCircle size={16} className="mr-1" />
                  Completed
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mt-4">Redirecting to transactions...</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Modal isOpen={true} onClose={currentStep === 1 ? onClose : undefined} title="Secure Purchase" size="md">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                    currentStep >= step.id
                      ? 'bg-cyan-600 border-cyan-600 text-white'
                      : 'bg-gray-700 border-gray-600 text-gray-400'
                  }`}
                >
                  <step.icon size={20} />
                </div>
                <span className={`text-xs mt-2 text-center ${currentStep >= step.id ? 'text-cyan-400' : 'text-gray-500'}`}>
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${currentStep > step.id ? 'bg-cyan-600' : 'bg-gray-700'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm">{steps[currentStep - 1]?.description}</p>
      </div>

      {renderStepContent()}
    </Modal>
  );
};

export default PurchaseFlow;
