import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAuth } from '../contexts/AuthContext';
import { BarChart3, User, LogOut, Crown } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-gray-900">CryptoTracker</span>
            </Link>
            
            {user && (
              <nav className="flex space-x-6">
                <Link
                  to="/"
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    isActive('/') ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/portfolio"
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    isActive('/portfolio') ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Portfolio
                </Link>
                <Link
                  to="/rankings"
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    isActive('/rankings') ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  Rankings
                </Link>
              </nav>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <ConnectButton />
            
            {user ? (
              <div className="flex items-center space-x-3">
                {!user.isPremium && (
                  <Link to="/premium" className="btn btn-primary flex items-center space-x-1">
                    <Crown className="h-4 w-4" />
                    <span>Upgrade</span>
                  </Link>
                )}
                
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                  <User className="h-4 w-4" />
                  <span>{user.name}</span>
                  {user.isPremium && (
                    <Crown className="h-4 w-4 text-yellow-500" />
                  )}
                </div>
                
                <button
                  onClick={logout}
                  className="btn btn-secondary flex items-center space-x-1"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <Link to="/login" className="btn btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;