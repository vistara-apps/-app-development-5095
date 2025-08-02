import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import PriceCard from '../components/PriceCard';
import PortfolioChart from '../components/PortfolioChart';
import AddAssetModal from '../components/AddAssetModal';
import { Plus, Trash2, Edit } from 'lucide-react';

const Portfolio = () => {
  const { user } = useAuth();
  const { portfolio, cryptocurrencies, addAsset, removeAsset, getPortfolioValue, getPortfolioGainLoss } = useData();
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState(null);

  if (!user) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Please login to view your portfolio</h1>
      </div>
    );
  }

  const portfolioValue = getPortfolioValue();
  const portfolioGainLoss = getPortfolioGainLoss();
  const portfolioGainLossPercent = portfolioValue > 0 ? (portfolioGainLoss / (portfolioValue - portfolioGainLoss)) * 100 : 0;

  const handleAddAsset = (crypto) => {
    setSelectedCrypto(crypto);
    setShowAddModal(true);
  };

  const handleQuickAdd = () => {
    // Add Bitcoin as example
    const bitcoin = cryptocurrencies.find(c => c.symbol === 'btc');
    if (bitcoin) {
      setSelectedCrypto(bitcoin);
      setShowAddModal(true);
    }
  };

  const portfolioAssets = portfolio.map(asset => {
    const crypto = cryptocurrencies.find(c => c.symbol === asset.symbol);
    if (!crypto) return asset;

    const currentValue = asset.amount * crypto.current_price;
    const costBasis = asset.amount * asset.avgCost;
    const gainLoss = currentValue - costBasis;
    const gainLossPercent = costBasis > 0 ? (gainLoss / costBasis) * 100 : 0;

    return {
      ...asset,
      currentPrice: crypto.current_price,
      currentValue,
      costBasis,
      gainLoss,
      gainLossPercent
    };
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Portfolio</h1>
        <button
          onClick={handleQuickAdd}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Asset</span>
        </button>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PriceCard
          title="Total Portfolio Value"
          value={portfolioValue}
          change={portfolioGainLoss}
          changePercent={portfolioGainLossPercent}
        />
        <PriceCard
          title="Total Assets"
          value={portfolio.length}
          change={0}
          changePercent={0}
        />
        <PriceCard
          title="Best Performer"
          value={portfolioAssets.length > 0 ? 
            portfolioAssets.reduce((best, current) => 
              current.gainLossPercent > best.gainLossPercent ? current : best
            ).name : 'N/A'
          }
          change={portfolioAssets.length > 0 ? 
            portfolioAssets.reduce((best, current) => 
              current.gainLossPercent > best.gainLossPercent ? current : best
            ).gainLoss : 0
          }
          changePercent={portfolioAssets.length > 0 ? 
            portfolioAssets.reduce((best, current) => 
              current.gainLossPercent > best.gainLossPercent ? current : best
            ).gainLossPercent : 0
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Portfolio Chart */}
        <PortfolioChart portfolio={portfolio} cryptocurrencies={cryptocurrencies} />

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Premium Analytics</h3>
          {user.isPremium ? (
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-700">Advanced portfolio insights coming soon!</p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-700 mb-2">Unlock premium analytics</p>
                <p className="text-xs text-yellow-600">Performance tracking, risk analysis, and more</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Holdings Table */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Holdings</h3>
        {portfolioAssets.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No assets in your portfolio yet</p>
            <button
              onClick={handleQuickAdd}
              className="btn btn-primary"
            >
              Add Your First Asset
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Asset
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Avg Cost
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Current Price
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Current Value
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Gain/Loss
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {portfolioAssets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {asset.image && (
                          <img src={asset.image} alt={asset.name} className="h-8 w-8 rounded-full mr-3" />
                        )}
                        <div>
                          <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                          <div className="text-sm text-gray-500 uppercase">{asset.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      {asset.amount.toFixed(6)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      ${asset.avgCost.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      ${asset.currentPrice?.toFixed(2) || '0.00'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                      ${asset.currentValue?.toFixed(2) || '0.00'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className={`text-sm ${
                        asset.gainLoss >= 0 ? 'text-success' : 'text-danger'
                      }`}>
                        ${asset.gainLoss?.toFixed(2) || '0.00'}
                        <br />
                        <span className="text-xs">
                          ({asset.gainLoss >= 0 ? '+' : ''}{asset.gainLossPercent?.toFixed(2) || '0.00'}%)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <button
                        onClick={() => removeAsset(asset.id)}
                        className="text-danger hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AddAssetModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        crypto={selectedCrypto}
        onAdd={addAsset}
      />
    </div>
  );
};

export default Portfolio;