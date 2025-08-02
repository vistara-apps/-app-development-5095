import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import PriceCard from '../components/PriceCard';
import CryptoTable from '../components/CryptoTable';
import { TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { cryptocurrencies, marketData, getPortfolioValue, getPortfolioGainLoss, isLoading } = useData();

  if (!user) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <BarChart3 className="h-16 w-16 text-primary-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to CryptoTracker</h1>
          <p className="text-gray-600 mb-8">Your all-in-one solution for managing and analyzing your crypto portfolio</p>
          <div className="space-y-2 text-sm text-gray-500">
            <p>✓ Track your portfolio across multiple exchanges</p>
            <p>✓ Real-time market data for top 100 cryptocurrencies</p>
            <p>✓ Advanced analytics and insights</p>
          </div>
        </div>
      </div>
    );
  }

  const portfolioValue = getPortfolioValue();
  const portfolioGainLoss = getPortfolioGainLoss();
  const portfolioGainLossPercent = portfolioValue > 0 ? (portfolioGainLoss / (portfolioValue - portfolioGainLoss)) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Welcome Message */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
        <p className="text-gray-600 mt-2">Here's what's happening in your crypto world</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <PriceCard
          title="Portfolio Value"
          value={portfolioValue}
          change={portfolioGainLoss}
          changePercent={portfolioGainLossPercent}
          isLoading={isLoading}
        />
        <PriceCard
          title="Total Market Cap"
          value={marketData?.total_market_cap?.usd}
          change={marketData?.market_cap_change_24h_usd || 0}
          changePercent={marketData?.market_cap_change_percentage_24h_usd || 0}
          isLoading={isLoading}
        />
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Users className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Active Cryptos</p>
              <p className="text-2xl font-bold text-gray-900">
                {marketData?.active_cryptocurrencies?.toLocaleString() || '0'}
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success bg-opacity-10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Markets</p>
              <p className="text-2xl font-bold text-gray-900">
                {marketData?.markets?.toLocaleString() || '0'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Cryptocurrencies */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Top 100 Cryptocurrencies</h2>
          <p className="text-sm text-gray-500">Real-time data from CoinGecko</p>
        </div>
        
        {isLoading ? (
          <div className="card">
            <div className="animate-pulse space-y-4">
              {[...Array(5)].map((_, i) => (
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
        ) : (
          <CryptoTable cryptocurrencies={cryptocurrencies.slice(0, 10)} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;