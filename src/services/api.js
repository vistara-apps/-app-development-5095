import axios from 'axios';

const API_BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchCryptocurrencies = async (limit = 100) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: limit,
        page: 1,
        sparkline: false
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching cryptocurrencies:', error);
    return [];
  }
};

export const fetchMarketData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/global`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching market data:', error);
    return null;
  }
};

export const fetchCoinDetails = async (coinId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/coins/${coinId}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching coin details:', error);
    return null;
  }
};