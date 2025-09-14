import React, { useState, useEffect } from "react";
import { X, Save, Plus, Minus, Hash, Printer, User } from "lucide-react";
import { generatePDF, printReceipt } from "../utils/printUtils";
import type { TestReceipt, Customer, UserData } from "../types";

interface TestReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (receipt: Omit<TestReceipt, "id" | "createdAt">) => void;
}

const TestReceiptModal: React.FC<TestReceiptModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [userData, setUserData] = useState<UserData>();
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    receiptNumber: 0,
    customerId: 0,
    customerName: "",
    userId: Number(localStorage.getItem("userId")),
    userName: "",
    weights: [0], // ✅ start with one weight field
    sumOfWeight: 0,
    rate: 0,
    value: 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [savedReceipt, setSavedReceipt] = useState<TestReceipt | null>(null);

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
      if (formData.userName) return;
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
          userName: data.userName, // Safe: only runs if userData exists
        }));
      } catch (error) {
        console.error("Failed to fetch user data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [formData.userName]);

  // fetch Receipt Number
  useEffect(() => {
    const fetchReceipt = async () => {
      if (formData.receiptNumber !== 0) return; // already fetched once

      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:8080/receipts/generate-receipt", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();
        setFormData((prev) => ({
          ...prev,
          receiptNumber: data,
        }));
      } catch (error) {
        console.error("Failed to fetch receipt Number", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReceipt();
  }, [formData.receiptNumber]);


  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Name is required";
    }

    if (formData.weights.length === 0) {
      newErrors.weights = "At least one weight is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const saveReceiptToDB = async (payload: any) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8080/receipts/createReceipt", {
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



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const receiptData: TestReceipt = {
        ...formData,
        value: formData.sumOfWeight * formData.rate, // ensure correct value
      };

      setSavedReceipt(receiptData);
      onSave(receiptData);
      setShowPrintPreview(true);

      // ✅ Create payload for API
      const apiPayload: Record<string, any> = {
        customerId: formData.customerId,
        rate: formData.rate,
        userId: formData.userId,
      };

      // map weights dynamically into weight1, weight2, ...
      formData.weights.forEach((w, i) => {
        apiPayload[`weight${i + 1}`] = w;
      });
      console.log(apiPayload);
      saveReceiptToDB(apiPayload);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "rate" ? Number(value) : value,
      value:
        name === "rate"
          ? Number(value) * prev.sumOfWeight
          : prev.rate * prev.sumOfWeight,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCustomerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCustomerId = parseInt(e.target.value, 10);
    const selectedCustomer = customers.find(
      (c) => c.customerId === selectedCustomerId
    );

    if (selectedCustomer) {
      setFormData((prev) => ({
        ...prev,
        customerId: selectedCustomer.customerId,
        customerName: selectedCustomer.customerName,
      }));
    }
  };

  const handleWeightChange = (index: number, value: number) => {
    const newWeights = [...formData.weights];
    newWeights[index] = value;

    const total = newWeights.reduce((acc, w) => acc + (Number(w) || 0), 0);

    setFormData((prev) => ({
      ...prev,
      weights: newWeights,
      sumOfWeight: total,
      value: total * prev.rate,
    }));

    if (errors.weights) {
      setErrors((prev) => ({ ...prev, weights: "" }));
    }
  };

  const addWeight = () => {
    if (formData.weights.length < 10) {
      setFormData((prev) => ({
        ...prev,
        weights: [...prev.weights, 0],
      }));
    } else {
      alert("Only 10 weights can be added at one slip");
    }
  };

  const removeWeight = (index: number) => {
    const newWeights = formData.weights.filter((_, i) => i !== index);
    const total = newWeights.reduce((acc, w) => acc + (Number(w) || 0), 0);

    setFormData((prev) => ({
      ...prev,
      weights: newWeights,
      sumOfWeight: total,
      value: total * prev.rate,
    }));
  };

  const handlePrint = () => {
    printReceipt("test-receipt-content");
  };

  const handleDownloadPDF = async () => {
    if (!savedReceipt) {
      alert("No receipt data available");
      return;
    }
    const filename = `test-receipt-${savedReceipt?.receiptNumber || "unknown"
      }.pdf`;
    const success = await generatePDF("test-receipt-content", filename);
    if (success) {
      console.log("PDF generated successfully");
    }
  };

  const handleClose = () => {
    setFormData({
      receiptNumber: 0,
      customerId: 0,
      customerName: "",
      userId: Number(localStorage.getItem("userId")),
      weights: [0],
      sumOfWeight: 0,
      userName: "",
      rate: 0,
      value: 0,
    });
    setErrors({});
    setShowPrintPreview(false);
    setSavedReceipt(null);
    onClose();
  };

  const handleNewReceipt = () => {
    setFormData({
      receiptNumber: 0,
      customerId: 0,
      customerName: "",
      userId: Number(localStorage.getItem("userId")),
      userName: "",
      weights: [0],
      sumOfWeight: 0,
      rate: 0,
      value: 0,
    });
    console.log(formData.userName)
    setErrors({});
    setShowPrintPreview(false);
    setSavedReceipt(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {showPrintPreview
              ? "Test Receipt - Print Preview"
              : "Generate Test Receipt"}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {!showPrintPreview ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Customer ID and Receipt No */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Hash className="w-4 h-4 inline mr-1" />
                  Customer ID *
                </label>
                <input
                  type="text"
                  value={formData.customerId}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                  placeholder="Auto-filled from dropdown"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Receipt No.
                </label>
                <input
                  type="text"
                  name="receiptNumber"
                  value={formData.receiptNumber}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                />
              </div>
            </div>

            {/* Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-1" />
                Salesman Name *
              </label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"

              />
              {errors.userName && (
                <p className="text-red-500 text-xs mt-1">{errors.rate}</p>
              )}
            </div>

            {/* Customer Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Customer Name *
              </label>
              <select
                name="customerId"
                value={formData.customerId}
                onChange={handleCustomerChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">-- Select Customer --</option>
                {customers.map((customer) => (
                  <option key={customer.customerId} value={customer.customerId}>
                    {customer.customerName}
                  </option>
                ))}
              </select>
              {errors.customerName && (
                <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>
              )}
            </div>

            {/* Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rate *
              </label>
              <input
                type="number"
                name="rate"
                value={formData.rate}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="Enter rate"
              />
              {errors.rate && (
                <p className="text-red-500 text-xs mt-1">{errors.rate}</p>
              )}
            </div>

            {/* Weights */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weights (grams) *
              </label>
              <div className="space-y-2">
                {formData.weights.map((weight, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="number"
                      step="0.01"
                      value={weight}
                      onChange={(e) =>
                        handleWeightChange(index, Number(e.target.value))
                      }
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder={`Weight ${index + 1}`}
                    />
                    {formData.weights.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeWeight(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                    )}
                    {index === formData.weights.length - 1 && (
                      <button
                        type="button"
                        onClick={addWeight}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {errors.weights && (
                <p className="text-red-500 text-xs mt-1">{errors.weights}</p>
              )}
            </div>

            {/* Total Value */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Weight *
              </label>
              <input
                type="number"
                name="value"
                value={formData.sumOfWeight}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              {errors.value && (
                <p className="text-red-500 text-xs mt-1">{errors.value}</p>
              )}
            </div>

            {/* Total Value */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total Value *
              </label>
              <input
                type="number"
                name="value"
                value={formData.value}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              {errors.value && (
                <p className="text-red-500 text-xs mt-1">{errors.value}</p>
              )}
            </div>

            {/* Actions */}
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
            {/* ✅ Print Preview Content stays same as before */}
            <div id="test-receipt-content">
              <h1 className="font-bold text-lg uppercase text-center">GOLD TESTING LABORATORY</h1>
              <p className="text-sm text-center">Professional Gold Trading Services</p>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between"><span>Receipt No:</span><span>{formData.receiptNumber}</span></div>
                <div className="flex justify-between"><span>Customer:</span><span>{formData.customerName}</span></div>
                <div className="flex flex-col gap-2">
                  {formData.weights.map((weight, index) => (
                    <div key={index} className="flex justify-between">
                      <span>Weight {index + 1}:</span>
                      <span>{weight}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between"><span>Total Weight:</span><span>{formData.sumOfWeight}</span></div>
                <div className="flex justify-between"><span>Rate:</span><span>{formData.rate} g</span></div>
                <div className="flex justify-between"><span>Total Value:</span><span>Rs. {formData.value}</span></div>
                <div className="flex justify-between"><span>Salesman:</span><span> {formData.userName}</span></div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 no-print">
              <button
                onClick={handleDownloadPDF}
                className="px-4 py-2 text-blue-600 hover:text-blue-800 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Download PDF
              </button>
              <button
                onClick={handleNewReceipt}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                New Receipt
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all"
              >
                <Printer className="w-4 h-4 mr-2" />
                Print Receipt
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestReceiptModal;
