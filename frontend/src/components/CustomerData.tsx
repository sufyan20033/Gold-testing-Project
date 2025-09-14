import React, { useState,useEffect } from 'react';
import { ArrowLeft, Search, Filter, Plus, Edit, Trash2, Users, User } from 'lucide-react';
import CustomerModal from './CustomerModal';
import type { Customer } from '../types';

interface CustomerDataProps {
  onBack: () => void;
}

const CustomerData: React.FC<CustomerDataProps> = ({ onBack }) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const token = localStorage.getItem("token") || "";

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | 'Walkin' | 'Vendor'>('all');

  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:8080/customers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch customers");
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      console.error(err);
      alert( "Failed to load customers.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchCustomers();
  }, []);



  const handleAddCustomer = () => {
    setEditingCustomer(null);
    setIsModalOpen(true);

  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const handleDeleteCustomer = async (id: number) => {
    if (!id) return;

    if (!window.confirm("Are you sure you want to delete this customer?")) return;

    try {
      const res = await fetch(`http://localhost:8080/customers/deleteCustomer/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status !== 200 && res.status !== 204) throw new Error("Delete failed");

      alert("Customer deleted successfully!" );
      setCustomers(prev => prev.filter(c => c.customerId !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete customer.");
    }
  };


  const handleSaveCustomer = async (
  customerData: Omit<Customer, "customerId" | "createdAt">
) => {
  try {
    const token = localStorage.getItem("token") || "";

    let url = "http://localhost:8080/customers/createCustomer";
    let method: "POST" | "PATCH" = "POST";

    // 👉 If editing, switch to update endpoint
    if (editingCustomer) {
      url = `http://localhost:8080/customers/updateCustomer/${editingCustomer.customerId}`;
      method = "PATCH";
    }

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(customerData),
    });

    if (!response.ok) {
      alert(`Failed to ${method === "POST" ? "create" : "update"} customer`);
      throw new Error(
        `Failed to ${method === "POST" ? "create" : "update"} customer`
      );
    }

    const savedCustomer = await response.json();
    console.log("✅ Customer saved:", savedCustomer);

    // ✅ Update frontend state with backend response
    setCustomers((prev) => {
      if (editingCustomer) {
        // Update mode
        return prev.map((c) =>
          c.customerId === editingCustomer.customerId ? savedCustomer : c
        );
      } else {
        // Create mode
        return [...prev, savedCustomer];
      }
    });

    // ✅ Clear editing state & close modal
    setEditingCustomer(null);
    setIsModalOpen(false);
  } catch (err) {
    console.error("❌ Error saving customer:", err);
    alert("Failed to save customer");
  }
};




  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phoneNumber.includes(searchTerm) ||
                         customer.customerId.toString().includes(searchTerm);
    
    const matchesFilter = filterCategory === 'all' || customer.category === filterCategory;
    
    return matchesSearch && matchesFilter;
  });

  //const existingCustomerIDs = customers.map(c => c.customerId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={onBack}
            className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="w-6 h-6 text-amber-500 mr-3" />
            Customer Data Management
          </h1>
        </div>
        {/* <button
          onClick={handleAddCustomer}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </button> */}
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search customers by name, ID, phone, email, or CNIC..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as 'all' | 'Walkin' | 'Vendor')}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="Walkin">Walk-in</option>
              <option value="Vendor">Vendor</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {filteredCustomers.length} of {customers.length} customers
          </span>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              Walk-in: {customers.filter(c => c.category === 'Walkin').length}
            </span>
            <span className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              Vendor: {customers.filter(c => c.category === 'Vendor').length}
            </span>
          </div>
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact Info
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.customerId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{customer.customerId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-2" />
                      <div className="text-sm font-medium text-gray-900">{customer.customerName}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{customer.phoneNumber}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      customer.category === 'Vendor' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {customer.category === 'Vendor' ? 'Vendor' : 'Walk-in'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditCustomer(customer)}
                        className="text-amber-600 hover:text-amber-800 p-2 rounded-lg hover:bg-amber-50 transition-colors"
                        title="Edit Customer"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCustomer(customer.customerId)}
                        className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
                        title="Delete Customer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No customers found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || filterCategory !== 'all' 
                  ? 'Try adjusting your search or filter criteria.' 
                  : 'Get started by adding your first customer.'}
              </p>
              {!searchTerm && filterCategory === 'all' && (
                <button
                  onClick={handleAddCustomer}
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Customer
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <CustomerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCustomer}
        customer={editingCustomer}
      />
    </div>
  );
};

export default CustomerData;