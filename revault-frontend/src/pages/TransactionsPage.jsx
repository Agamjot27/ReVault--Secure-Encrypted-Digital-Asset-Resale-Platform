import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTransactionsSuccess } from '../store/slices/transactionsSlice';
import { History, ExternalLink, Lock, Shield, CheckCircle, Download, Eye, EyeOff } from 'lucide-react';

const TransactionsPage = () => {
  const dispatch = useDispatch();
  const { transactions } = useSelector((state) => state.transactions);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [revealedKeys, setRevealedKeys] = useState({});

  useEffect(() => {
    // Mock transaction data
    const mockTransactions = [
      {
        id: 'tx1',
        listingTitle: 'Concert Ticket: Neon Dreams',
        amount: 75.00,
        status: 'completed',
        timestamp: '2024-10-11T14:30:00Z',
        completedAt: '2024-10-11T14:35:00Z',
        transactionHash: '0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385',
        blockchainRecord: '0x1234...5678',
        decryptionKey: 'A7F9D2E1C0B5A8E3F1D4C7B2A9E6F3D0',
        sellerName: 'John Doe',
        type: 'purchase',
      },
      {
        id: 'tx2',
        listingTitle: 'Gaming Account: Fortnite Pro',
        amount: 85.00,
        status: 'completed',
        timestamp: '2024-10-10T10:15:00Z',
        completedAt: '2024-10-10T10:20:00Z',
        transactionHash: '0x8a0fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91386',
        blockchainRecord: '0x2345...6789',
        decryptionKey: 'B8G0E3F2D1C6B9F4G2E5D8C3B0F7G4E1',
        sellerName: 'Alex Davis',
        type: 'purchase',
      },
      {
        id: 'tx3',
        listingTitle: 'E-Book: The Quantum Heist',
        amount: 15.00,
        status: 'completed',
        timestamp: '2024-10-09T16:45:00Z',
        completedAt: '2024-10-09T16:50:00Z',
        transactionHash: '0x9b1fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91387',
        blockchainRecord: '0x3456...7890',
        decryptionKey: 'C9H1F4G3E2D7C0G5H3F6E9D4C1G8H5F2',
        sellerName: 'Sarah Williams',
        type: 'purchase',
      },
    ];
    dispatch(fetchTransactionsSuccess(mockTransactions));
  }, [dispatch]);

  const toggleKeyReveal = (txId) => {
    setRevealedKeys((prev) => ({
      ...prev,
      [txId]: !prev[txId],
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700 mb-6">
        <div className="flex items-center space-x-3 mb-6">
          <History className="text-cyan-400" size={32} />
          <h2 className="text-3xl font-bold text-cyan-400">Transaction History</h2>
        </div>
        <p className="text-gray-400">
          All transactions are encrypted and recorded on the blockchain for transparency and security
        </p>
      </div>

      {transactions.length === 0 ? (
        <div className="bg-gray-800 p-12 rounded-lg shadow-xl border border-gray-700 text-center">
          <History className="text-gray-600 mx-auto mb-4" size={64} />
          <p className="text-gray-400 text-lg">No transactions yet</p>
          <p className="text-gray-500 text-sm mt-2">Your purchase history will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="bg-gray-800 rounded-lg shadow-xl border border-gray-700 overflow-hidden hover:border-cyan-500 transition-all"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{tx.listingTitle}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span>Seller: {tx.sellerName}</span>
                      <span>•</span>
                      <span>{formatDate(tx.timestamp)}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-cyan-400 mb-1">
                      ${tx.amount.toFixed(2)}
                    </div>
                    <div className="flex items-center space-x-1 text-green-400 text-sm">
                      <CheckCircle size={16} />
                      <span>Completed</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-sm font-semibold">Transaction Hash</span>
                      <Shield className="text-cyan-400" size={16} />
                    </div>
                    <div className="flex items-center justify-between">
                      <code className="text-cyan-400 text-xs font-mono truncate mr-2">
                        {tx.transactionHash}
                      </code>
                      <a
                        href={`https://etherscan.io/tx/${tx.transactionHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-cyan-300 flex-shrink-0"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>

                  <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-400 text-sm font-semibold">Blockchain Record</span>
                      <Lock className="text-green-400" size={16} />
                    </div>
                    <div className="flex items-center justify-between">
                      <code className="text-green-400 text-xs font-mono">
                        {tx.blockchainRecord}
                      </code>
                      <a
                        href={`https://etherscan.io/tx/${tx.blockchainRecord}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-green-300 flex-shrink-0"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-700 p-4 rounded-lg border border-gray-600">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm font-semibold">Decryption Key</span>
                    <button
                      onClick={() => toggleKeyReveal(tx.id)}
                      className="text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
                    >
                      {revealedKeys[tx.id] ? (
                        <>
                          <EyeOff size={16} />
                          <span className="text-xs">Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye size={16} />
                          <span className="text-xs">Reveal</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <code className="text-yellow-400 text-sm font-mono">
                      {revealedKeys[tx.id] ? tx.decryptionKey : '••••••••••••••••••••••••••••••••'}
                    </code>
                    {revealedKeys[tx.id] && (
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(tx.decryptionKey);
                        }}
                        className="text-yellow-400 hover:text-yellow-300 text-xs flex items-center space-x-1 ml-2"
                      >
                        <Download size={14} />
                        <span>Copy</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center space-x-2 text-xs text-gray-500">
                  <Lock size={12} />
                  <span>AES-256 Encrypted • SHA-256 Hashed • Blockchain Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;
