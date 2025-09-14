import React, { useState } from 'react';
import { Loader, LogOut } from 'lucide-react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CustomerData from './components/CustomerData';
import TestData from './components/TestData';
import type { User } from './types';
import SalePurchaseData from './components/SalePurchaseData';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState<'dashboard' | 'customer-data' | 'test-data'| 'sale-purchase-data' >('dashboard');

  const handleLogin = (username: string, password: string) => {
    const userData: User = {
      username,
      password
    };
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("token");
    setUser(null);
    setActiveView('dashboard');
  };

  const handleViewChange = (view: 'dashboard' | 'customer-data' | 'test-data' | 'sale-purchase-data') => {
    setActiveView(view);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center">
                {/* Replace the colored box with your image */}
                <img
                  src="../logo.png"
                  alt="Gold Testing Lab Logo"
                  className="w-8 h-8 rounded-lg mr-3"
                />
                <h1 className="text-xl font-bold text-gray-900">AM Gold Testing Lab</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user.username}</p>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'dashboard' && (
          <Dashboard user={user} onViewChange={handleViewChange} />
        )}
        {activeView === 'customer-data' && (
          <CustomerData onBack={() => setActiveView('dashboard')} />
        )}
        {activeView === 'test-data' && (
          <TestData onBack={() => setActiveView('dashboard')} />
        )}
        {activeView === 'sale-purchase-data' && (
          <SalePurchaseData onBack={() => setActiveView('dashboard')} />
        )}
      </main>
    </div>
  );
}

export default App;