import React, { useState, useEffect } from 'react';
import { X, Save, DollarSign, Printer, Weight } from 'lucide-react';
import { generatePDF, printReceipt } from '../utils/printUtils';
import type { SalePurchaseRceipt, Customer, UserData } from '../types';

interface SalePurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (receipt: Omit<SalePurchaseRceipt, 'salePurchaseId' | 'createdAt'>) => void;
}

const SalePurchaseModal: React.FC<SalePurchaseModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    salePurchaseReceiptNo: 0,
    saleOrPurchase: "", // sale | purchase
    torp: "", // tezaab | pocha
    weight: 0,
    rate: 0,
    value: 0,
    userId: Number(localStorage.getItem("userId")),
    customerId: 0,
    customerName: "",
    userName: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [savedReceipt, setSavedReceipt] = useState<SalePurchaseRceipt | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [userData, setUserData] = useState<UserData>();
  const [loading, setLoading] = useState(true);

  // fetch customers
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8080/customers", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();
        setCustomers(data);
      } catch (error) {
        console.error("Failed to fetch customers", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  // fetch User Data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:8080/user/${localStorage.getItem("userId")}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();
        setUserData(data);
        setFormData((prev) => ({
          ...prev,
          userName: data.userName,
        }));
      } catch (error) {
        console.error("Failed to fetch user data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const fetchReceipt = async () => {
      if (formData.salePurchaseReceiptNo !== 0) return; // already fetched once

      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8080/SalePurchases/generate/salepurchase", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();
        setFormData((prev) => ({
          ...prev,
          salePurchaseReceiptNo: data,
        }));
      } catch (error) {
        console.error("Failed to fetch receipt Number", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReceipt();
  }, [formData.salePurchaseReceiptNo]);


  const saveReceiptToDB = async (payload: any) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8080/SalePurchases/createSalePurchase", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Failed to save receipt: ${response.status}`);
      }

      const data = await response.text();
      alert("✅ Receipt saved successfully:");
      return data;
    } catch (error) {
      console.log("❌ Error saving receipt:", error);
      alert("Failed to save receipt");
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer is required';
    }
    if (!formData.weight || Number(formData.weight) <= 0) {
      newErrors.weight = 'Weight must be a valid positive number';
    }
    if (!formData.rate || Number(formData.rate) <= 0) {
      newErrors.rate = 'Rate must be a valid positive number';
    }
    if (!formData.value || Number(formData.value) <= 0) {
      newErrors.value = 'Value must be a valid positive number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const receiptData: SalePurchaseRceipt = {
        ...formData,
        value: formData.weight * formData.rate, // ensure correct value
      };

      setSavedReceipt(receiptData);
      onSave(receiptData);
      setShowPrintPreview(true);

      // ✅ Create payload for API
      const apiPayload: Record<string, any> = {
        saleOrPurchase: formData.saleOrPurchase,
        torp: formData.torp,
        weight: formData.weight,
        rate: formData.rate,
        customerId: formData.customerId,
        userId: formData.userId,
      };


      console.log(apiPayload);
      saveReceiptToDB(apiPayload);
    }
  };

  const handleTypeChange = (type: 'sale' | 'purchase') => {
    setFormData(prev => ({ ...prev, saleOrPurchase: type }));
  };

  const handleTorpChange = (material: 'tezaab' | 'pocha') => {
    setFormData(prev => ({ ...prev, torp: material }));
  };

  const handlePrint = () => {
    printReceipt('sale-purchase-receipt-content');
  };

  // When weight changes
  const handleWeightChange = (weight: number) => {
    setFormData((prev) => ({
      ...prev,
      weight,
      value: weight * prev.rate, // auto-calc value
    }));

    if (errors.weight) {
      setErrors((prev) => ({ ...prev, weight: "" }));
    }
  };

  // When rate changes
  const handleRateChange = (rate: number) => {
    setFormData((prev) => ({
      ...prev,
      rate,
      value: prev.weight * rate, // auto-calc value
    }));

    if (errors.rate) {
      setErrors((prev) => ({ ...prev, rate: "" }));
    }
  };

  const handleDownloadPDF = async () => {
    if (!savedReceipt) return;
    const filename = `${savedReceipt.saleOrPurchase}-receipt-${savedReceipt.salePurchaseId || 'unknown'}.pdf`;
    await generatePDF('sale-purchase-receipt-content', filename);
  };

  const handleClose = () => {
    setFormData({
      salePurchaseReceiptNo: 0,
      customerId: 0,
      customerName: '',
      userId: Number(localStorage.getItem("userId")),
      userName: "",
      saleOrPurchase: "",
      torp: "",
      weight: 0,
      rate: 0,
      value: 0
    });
    setErrors({});
    setShowPrintPreview(false);
    setSavedReceipt(null);
    onClose();
  };

  const handleCustomerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCustomerId = parseInt(e.target.value, 10);
    const selectedCustomer = customers.find(c => c.customerId === selectedCustomerId);
    if (selectedCustomer) {
      setFormData((prev) => ({
        ...prev,
        customerId: selectedCustomer.customerId,
        customerName: selectedCustomer.customerName,
      }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {showPrintPreview ? 'Sale/Purchase Receipt - Print Preview' : 'Generate Sale/Purchase Receipt'}
          </h2>
          <button onClick={handleClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {!showPrintPreview ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Receipt No.</label>
                <input
                  type="text"
                  name="salePurchaseReceiptNo"
                  value={formData.salePurchaseReceiptNo}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name *</label>
                <select
                  name="customerId"
                  value={formData.customerId}
                  onChange={handleCustomerChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="">-- Select Customer --</option>
                  {customers.map((c) => (
                    <option key={c.customerId} value={c.customerId}>
                      {c.customerName}
                    </option>
                  ))}
                </select>
                {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>}
              </div>
            </div>

            {/* Transaction Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Transaction Type *</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="saleOrPurchase"
                    value="sale"
                    checked={formData.saleOrPurchase === 'sale'}
                    onChange={() => handleTypeChange('sale')}
                    className="mr-2 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Sale</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="saleOrPurchase"
                    value="purchase"
                    checked={formData.saleOrPurchase === 'purchase'}
                    onChange={() => handleTypeChange('purchase')}
                    className="mr-2 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Purchase</span>
                </label>
              </div>
            </div>

            {/* Material Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Material Type *</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="torp"
                    value="tezaab"
                    checked={formData.torp === 'tezaab'}
                    onChange={() => handleTorpChange('tezaab')}
                    className="mr-2 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Tezaab</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="torp"
                    value="pocha"
                    checked={formData.torp === 'pocha'}
                    onChange={() => handleTorpChange('pocha')}
                    className="mr-2 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Pocha</span>
                </label>
              </div>
            </div>

            {/* Weight */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Weight (grams) *</label>
              <input
                type="number"
                step="0.01"
                name="weight"
                value={formData.weight}
                onChange={(e) => handleWeightChange(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Enter weight"
              />
              {errors.weight && <p className="text-red-500 text-xs mt-1">{errors.weight}</p>}
            </div>

            {/* Rate + Value */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-1" />
                  Rate (per gram) *
                </label>
                <input
                  type="number"
                  name="rate"
                  value={formData.rate}
                  onChange={(e) => handleRateChange(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  placeholder="Enter rate per gram"
                />
                {errors.rate && <p className="text-red-500 text-xs mt-1">{errors.rate}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Total Value *</label>
                <input
                  type="number"
                  name="value"
                  value={formData.value?.toFixed(2)}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                {errors.value && <p className="text-red-500 text-xs mt-1">{errors.value}</p>}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all"
              >
                <Save className="w-4 h-4 mr-2" />
                Generate Receipt
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6">
            <div id="sale-purchase-receipt-content" className="printable-content thermal-receipt">
              <h1 className="font-bold text-lg uppercase text-center">GOLD TESTING LABORATORY</h1>
              <p className="text-sm text-center">Professional Gold Trading Services</p>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between"><span>Receipt No:</span><span>{formData.salePurchaseReceiptNo}</span></div>
                <div className="flex justify-between"><span>Customer:</span><span>{formData.customerName}</span></div>
                <div className="flex justify-between"><span>Transaction:</span><span>{savedReceipt?.saleOrPurchase}</span></div>
                <div className="flex justify-between"><span>Material:</span><span>{savedReceipt?.torp}</span></div>
                <div className="flex justify-between"><span>Weight:</span><span>{savedReceipt?.weight} g</span></div>
                <div className="flex justify-between"><span>Rate:</span><span>Rs. {savedReceipt?.rate}</span></div>
                <div className="flex justify-between"><span>Total Value:</span><span>Rs. {savedReceipt?.value}</span></div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 no-print">
              <button onClick={handleDownloadPDF} className="px-4 py-2 text-blue-600 hover:text-blue-800 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors">Download PDF</button>
              <button onClick={handlePrint} className="flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all">
                <Printer className="w-4 h-4 mr-2" /> Print Receipt
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalePurchaseModal;
