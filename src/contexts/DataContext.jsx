import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchCryptocurrencies, fetchMarketData } from '../services/api';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [cryptocurrencies, setCryptocurrencies] = useState([]);
  const [marketData, setMarketData] = useState(null);
  const [portfolio, setPortfolio] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
    // Load portfolio from localStorage
    const storedPortfolio = localStorage.getItem('cryptoTracker_portfolio');
    if (storedPortfolio) {
      setPortfolio(JSON.parse(storedPortfolio));
    }
  }, []);

  const loadInitialData = async () => {
    try {
      const [cryptoData, market] = await Promise.all([
        fetchCryptocurrencies(),
        fetchMarketData()
      ]);
      setCryptocurrencies(cryptoData);
      setMarketData(market);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addAsset = (asset) => {
    const newPortfolio = [...portfolio, { ...asset, id: Date.now().toString() }];
    setPortfolio(newPortfolio);
    localStorage.setItem('cryptoTracker_portfolio', JSON.stringify(newPortfolio));
  };

  const removeAsset = (assetId) => {
    const newPortfolio = portfolio.filter(asset => asset.id !== assetId);
    setPortfolio(newPortfolio);
    localStorage.setItem('cryptoTracker_portfolio', JSON.stringify(newPortfolio));
  };

  const updateAsset = (assetId, updates) => {
    const newPortfolio = portfolio.map(asset =>
      asset.id === assetId ? { ...asset, ...updates } : asset
    );
    setPortfolio(newPortfolio);
    localStorage.setItem('cryptoTracker_portfolio', JSON.stringify(newPortfolio));
  };

  const getPortfolioValue = () => {
    return portfolio.reduce((total, asset) => {
      const crypto = cryptocurrencies.find(c => c.symbol === asset.symbol);
      if (crypto) {
        return total + (asset.amount * crypto.current_price);
      }
      return total;
    }, 0);
  };

  const getPortfolioGainLoss = () => {
    return portfolio.reduce((total, asset) => {
      const crypto = cryptocurrencies.find(c => c.symbol === asset.symbol);
      if (crypto) {
        const currentValue = asset.amount * crypto.current_price;
        const costBasis = asset.amount * asset.avgCost;
        return total + (currentValue - costBasis);
      }
      return total;
    }, 0);
  };

  const value = {
    cryptocurrencies,
    marketData,
    portfolio,
    isLoading,
    addAsset,
    removeAsset,
    updateAsset,
    getPortfolioValue,
    getPortfolioGainLoss,
    refreshData: loadInitialData
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};