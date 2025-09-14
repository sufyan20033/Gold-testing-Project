import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Filter, FileText, Calendar, User } from 'lucide-react';
import type { SalePurchaseRceipt, SalePurchaseSummary } from '../types';

interface SalePurchaseDataProps {
  onBack: () => void;
}

const SalePurchaseData: React.FC<SalePurchaseDataProps> = ({ onBack }) => {
  const [SalePurchaseReceipts, setSalePurchaseReceipts] = useState<SalePurchaseSummary[]>([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchReceipts = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/SalePurchases", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const rawData: any[][] = await response.json(); 
      // rawData is an array of arrays like [[3, "sufyan", "Muhammad...", 16.09, 5, 80.5, "2025-08-20..."]]

      // ✅ Map into objects
      const mappedData: SalePurchaseSummary[] = rawData.map(r => ({
        salePurchaseId: r[0],
        saleOrPurchase: r[1],
        torp: r[2],
        weight: r[3],
        rate: r[4],
        value: r[5],
        customerName: r[6],
        userName: r[7],
        createdAt: r[8],
      }));

      console.log(mappedData);
      setSalePurchaseReceipts(mappedData);

    } catch (error) {
      console.error("Failed to fetch receipts", error);
    } finally {
      setLoading(false);
    }
  };

  fetchReceipts();
}, []);



  const [searchTerm, setSearchTerm] = useState('');

  const filteredReceipts = SalePurchaseReceipts.filter(receipt => 
    receipt.salePurchaseId.toString().includes(searchTerm) ||
    receipt.customerName.includes(searchTerm.toLowerCase()) ||
    receipt.userName.includes(searchTerm.toLowerCase())
  );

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
            <FileText className="w-6 h-6 text-amber-500 mr-3" />
            Sale Purchase Data Management
          </h1>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search Sale purchase receipts by Customer Name, or Receipt Number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {filteredReceipts.length} of {SalePurchaseReceipts.length} Sale Purchase receipts
          </span>
        </div>
      </div>

      {/* Sale Purchase Receipts Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Receipt No.
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Salesman Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sale or Purchase
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  T or P
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Weight
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rate
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Record Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredReceipts.map((receipt) => (
                <tr key={receipt.salePurchaseId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{receipt.salePurchaseId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{receipt.customerName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="w-4 h-4 text-gray-400 mr-2" />
                      <div className="text-sm font-medium text-gray-900">{receipt.userName}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{receipt.saleOrPurchase}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{receipt.torp}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{receipt.weight?.toFixed(2)} grams</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {receipt.rate}
                    </div>
                    {/* <div className="text-xs text-gray-500">
                      {receipt.rate} item(s)
                    </div> */}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Rs: {receipt.value}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                      {new Date(receipt.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(receipt.createdAt).toLocaleTimeString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredReceipts.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Sale Purchase receipts found</h3>
              <p className="text-gray-500">
                {searchTerm 
                  ? 'Try adjusting your search criteria.' 
                  : 'Sale Purchase receipts will appear here once generated.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SalePurchaseData;