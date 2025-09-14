import React, { useState, useEffect } from "react";
import { X, Save, User, Phone, Users } from "lucide-react";
import type { Customer } from "../types";

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customerData: Omit<Customer, "customerId" | "createdAt">) => void; // ✅ renamed + typed properly
  customer: Customer | null;
}

type CustomerFormData = {
  customerName: string;
  phoneNumber: string;
  category: string;
  userId: number;
};

const CustomerModal: React.FC<CustomerModalProps> = ({
  isOpen,
  onClose,
  onSave,
  customer,
}) => {
  const [formData, setFormData] = useState<CustomerFormData>({
    customerName: "",
    phoneNumber: "03",
    category: "Walkin",
    userId: Number(localStorage.getItem("userId")) || 0,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (customer) {
        // Editing
        setFormData({
          customerName: customer.customerName,
          phoneNumber: customer.phoneNumber,
          category: customer.category,
          userId: Number(localStorage.getItem("userId")) || 0,
        });
      } else {
        // New
        setFormData({
          customerName: "",
          phoneNumber: "03",
          category: "Walkin",
          userId: Number(localStorage.getItem("userId")) || 0,
        });
      }
      setErrors({});
    }
  }, [customer, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) newErrors.customerName = "Name is required";
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = "Phone is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateForm()) return;

  setLoading(true);
  try {
    const url = customer
      ? `http://localhost:8080/customers/updateCustomer/${customer.customerId}`
      : "http://localhost:8080/customers/createCustomer";
    const method = customer ? "PATCH" : "POST";

    const token = localStorage.getItem("token") || "";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    // ✅ read response as text
    const text = await response.json();
    console.log("Backend response:", text);

    // ✅ accept 200 or 201 as success
    if (response.status === 200 || response.status === 201) {
      alert("Customer Information Saved "); // optional: show backend message
      onSave({
        customerName: formData.customerName,
        category: formData.category,
        phoneNumber: formData.phoneNumber,
        userId: formData.userId,
      });
      onClose();
    } else {
      alert("Customer Name Already Exists");
      throw new Error(`Server error: ${text}`);
    }
  } catch (err) {
    console.error("Error saving customer:", err);
    
    
  } finally {
    setLoading(false);
  }
};

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {customer ? "Edit Customer" : "Add New Customer"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {customer && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Customer ID</label>
              <input
                type="number"
                value={customer.customerId}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="w-4 h-4 inline mr-1" /> Full Name *
            </label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              placeholder="Enter full name"
            />
            {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Phone className="w-4 h-4 inline mr-1" /> Phone Number *
            </label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              placeholder="Enter phone number"
            />
            {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="w-4 h-4 inline mr-1" /> Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
            >
              <option value="Walkin">Walkin</option>
              <option value="Vendor">Vendor</option>
            </select>
          </div>

          <input type="hidden" name="userId" value={formData.userId} />

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50" disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 disabled:opacity-50" disabled={loading}>
              <Save className="w-4 h-4 mr-2" />
              {loading ? "Saving..." : customer ? "Update Customer" : "Save Customer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerModal;
