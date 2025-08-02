import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import CryptoTable from '../components/CryptoTable';
import AddAssetModal from '../components/AddAssetModal';

const Rankings = () => {
  const { user } = useAuth();
  const { cryptocurrencies, isLoading, addAsset } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState(null);

  const handleAddToPortfolio = (crypto) => {
    if (!user) {
      alert('Please login to add assets to your portfolio');
      return;
    }
    setSelectedCrypto(crypto);
    setShowAddModal(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="card">
            <div className="space-y-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cryptocurrency Rankings</h1>
          <p className="text-gray-600 mt-2">Top 100 cryptocurrencies by market cap</p>
        </div>
      </div>

      <CryptoTable
        cryptocurrencies={cryptocurrencies}
        onAddToPortfolio={handleAddToPortfolio}
        showAddButton={!!user}
      />

      <AddAssetModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        crypto={selectedCrypto}
        onAdd={addAsset}
      />
    </div>
  );
};

export default Rankings;