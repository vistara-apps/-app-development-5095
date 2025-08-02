import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Crown, Check, TrendingUp, PieChart, Bell, Shield } from 'lucide-react';

const Premium = () => {
  const { user, upgradeToPremium } = useAuth();
  const { createSession } = usePaymentContext();
  const [isPaying, setIsPaying] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      alert('Please login to upgrade');
      return;
    }

    setIsPaying(true);
    try {
      await createSession();
      upgradeToPremium();
      alert('Successfully upgraded to Premium!');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsPaying(false);
    }
  };

  if (user?.isPremium) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <div className="mb-8">
          <Crown className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">You're a Premium Member!</h1>
          <p className="text-gray-600">Thank you for supporting CryptoTracker</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-left">
            <TrendingUp className="h-8 w-8 text-primary-500 mb-3" />
            <h3 className="font-semibold mb-2">Advanced Analytics</h3>
            <p className="text-sm text-gray-600">Deep portfolio insights and performance metrics</p>
          </div>
          <div className="card text-left">
            <Bell className="h-8 w-8 text-primary-500 mb-3" />
            <h3 className="font-semibold mb-2">Price Alerts</h3>
            <p className="text-sm text-gray-600">Get notified when your coins hit target prices</p>
          </div>
          <div className="card text-left">
            <Shield className="h-8 w-8 text-primary-500 mb-3" />
            <h3 className="font-semibold mb-2">Priority Support</h3>
            <p className="text-sm text-gray-600">24/7 premium customer support</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <Crown className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Upgrade to Premium</h1>
        <p className="text-xl text-gray-600">Unlock advanced features and take your crypto tracking to the next level</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Premium Features</h2>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Check className="h-6 w-6 text-success mt-1" />
              <div>
                <h4 className="font-semibold">Advanced Portfolio Analytics</h4>
                <p className="text-sm text-gray-600">Detailed performance metrics, risk analysis, and correlation insights</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Check className="h-6 w-6 text-success mt-1" />
              <div>
                <h4 className="font-semibold">Price Alerts & Notifications</h4>
                <p className="text-sm text-gray-600">Set custom price targets and get instant notifications</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Check className="h-6 w-6 text-success mt-1" />
              <div>
                <h4 className="font-semibold">Historical Data Access</h4>
                <p className="text-sm text-gray-600">Access to 5+ years of historical price and volume data</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Check className="h-6 w-6 text-success mt-1" />
              <div>
                <h4 className="font-semibold">Advanced Charting Tools</h4>
                <p className="text-sm text-gray-600">Technical indicators, candlestick charts, and drawing tools</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Check className="h-6 w-6 text-success mt-1" />
              <div>
                <h4 className="font-semibold">Portfolio Export</h4>
                <p className="text-sm text-gray-600">Export your data to CSV for tax reporting and analysis</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Check className="h-6 w-6 text-success mt-1" />
              <div>
                <h4 className="font-semibold">Priority Support</h4>
                <p className="text-sm text-gray-600">24/7 premium customer support with faster response times</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white">
          <div className="text-center mb-6">
            <div className="text-4xl font-bold mb-2">$9.99</div>
            <div className="text-primary-100">per month</div>
          </div>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5" />
              <span>All Premium Features</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5" />
              <span>30-Day Money Back</span>
            </div>
          </div>
          
          <button
            onClick={handleUpgrade}
            disabled={isPaying || !user}
            className="w-full bg-white text-primary-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            {isPaying ? 'Processing Payment...' : 'Upgrade Now'}
          </button>
          
          {!user && (
            <p className="text-center text-primary-100 text-sm mt-4">
              Please login to upgrade to Premium
            </p>
          )}
        </div>
      </div>

      <div className="bg-gray-100 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Free vs Premium</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Feature</th>
                <th className="text-center py-2">Free</th>
                <th className="text-center py-2">Premium</th>
              </tr>
            </thead>
            <tbody className="space-y-2">
              <tr className="border-b">
                <td className="py-2">Portfolio Tracking</td>
                <td className="text-center py-2"><Check className="h-5 w-5 text-success mx-auto" /></td>
                <td className="text-center py-2"><Check className="h-5 w-5 text-success mx-auto" /></td>
              </tr>
              <tr className="border-b">
                <td className="py-2">Top 100 Rankings</td>
                <td className="text-center py-2"><Check className="h-5 w-5 text-success mx-auto" /></td>
                <td className="text-center py-2"><Check className="h-5 w-5 text-success mx-auto" /></td>
              </tr>
              <tr className="border-b">
                <td className="py-2">Advanced Analytics</td>
                <td className="text-center py-2">-</td>
                <td className="text-center py-2"><Check className="h-5 w-5 text-success mx-auto" /></td>
              </tr>
              <tr className="border-b">
                <td className="py-2">Price Alerts</td>
                <td className="text-center py-2">-</td>
                <td className="text-center py-2"><Check className="h-5 w-5 text-success mx-auto" /></td>
              </tr>
              <tr>
                <td className="py-2">Historical Data</td>
                <td className="text-center py-2">Limited</td>
                <td className="text-center py-2">5+ Years</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Premium;