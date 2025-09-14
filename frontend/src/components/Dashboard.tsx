import React, { useState } from 'react';
import { Users, FileText, Receipt, Database, Settings, Plus } from 'lucide-react';
import CustomerModal from './CustomerModal';
import TestReceiptModal from './TestReceiptModal';
import SalePurchaseModal from './SalePurchaseModal';
import type { User, Customer, TestReceipt, SalePurchaseRceipt } from '../types';

interface DashboardProps {
  user: User;
  onViewChange: (view: 'dashboard' | 'customer-data' | 'test-data' | 'sale-purchase-data') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onViewChange }) => {
  const [customers, setCustomers] = useState<Customer[]>([
  ]);

  const [testReceipts, setTestReceipts] = useState<TestReceipt[]>([]);
  const [salePurchaseReceipts, setSalePurchaseReceipts] = useState<SalePurchaseRceipt[]>([]);

  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isTestReceiptModalOpen, setIsTestReceiptModalOpen] = useState(false);
  const [isSalePurchaseModalOpen, setIsSalePurchaseModalOpen] = useState(false);

  const handleAddCustomer = () => {
    setIsCustomerModalOpen(true);
  };

  const handleSaveCustomer = (customerData: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer: Customer = {
      ...customerData,
    };
    setCustomers(prev => [...prev, newCustomer]);
  };

  const handleSaveTestReceipt = (receiptData: Omit<TestReceipt, 'id' | 'createdAt'>) => {
    const newReceipt: TestReceipt = {
      ...receiptData,
    };
    setTestReceipts(prev => [...prev, newReceipt]);
  };

  const handleSaveSalePurchaseReceipt = (receiptData: Omit<SalePurchaseRceipt, 'id' | 'createdAt'>) => {
    const newReceipt: SalePurchaseRceipt = {
      ...receiptData,
      createdAt: new Date().toISOString()
    };
    setSalePurchaseReceipts(prev => [...prev, newReceipt]);
  };

  const handleRefine = () => {
    alert('Coming Soon!');
  };

  const existingCustomerIDs = customers.map(c => c.customerId);

  const quickActions = [
    {
      title: 'Add Customer',
      description: 'Register new customer',
      icon: Plus,
      color: 'from-green-500 to-emerald-500',
      onClick: handleAddCustomer
    },
    {
      title: 'Customer Data',
      description: 'View and manage customers',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      onClick: () => onViewChange('customer-data')
    },
    {
      title: 'Test Receipt',
      description: 'Generate test receipt',
      icon: FileText,
      color: 'from-purple-500 to-violet-500',
      onClick: () => setIsTestReceiptModalOpen(true)
    },
    {
      title: 'Test Data',
      description: 'View test receipts',
      icon: Database,
      color: 'from-orange-500 to-red-500',
      onClick: () => onViewChange('test-data')
    },
    {
      title: 'Sale/Purchase',
      description: 'Generate sale/purchase receipt',
      icon: Receipt,
      color: 'from-amber-500 to-yellow-500',
      onClick: () => setIsSalePurchaseModalOpen(true)
    },
    {
      title: 'Sale/Purchase Data',
      description: 'View sale/purchase receipt',
      icon: Database,
      color: 'from-red-500 to-orange-500',
      onClick: () => onViewChange('sale-purchase-data')
    },
    {
      title: 'Refine',
      description: 'Advanced options',
      icon: Settings,
      color: 'from-gray-500 to-slate-500',
      onClick: handleRefine
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 border border-amber-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, {user.username}!
        </h1>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left"
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                {action.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {action.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Modals */}
      <CustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
        onSave={handleSaveCustomer}
        existingCustomerIDs={existingCustomerIDs}
      />

      <TestReceiptModal
        isOpen={isTestReceiptModalOpen}
        onClose={() => setIsTestReceiptModalOpen(false)}
        onSave={handleSaveTestReceipt}
      />

      <SalePurchaseModal
        isOpen={isSalePurchaseModalOpen}
        onClose={() => setIsSalePurchaseModalOpen(false)}
        onSave={handleSaveSalePurchaseReceipt}
      />
    </div>
  );
};

export default Dashboard;