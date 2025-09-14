import React, { useState } from 'react';
import { Save, RefreshCw, User, Phone, Hash, Weight, Gem, Calendar, FileText } from 'lucide-react';
import type { TestData } from '../types';

interface TestingFormProps {
  onSaveTest: (testData: TestData) => void;
  existingData?: TestData | null;
}

const TestingForm: React.FC<TestingFormProps> = ({ onSaveTest, existingData }) => {
  const [formData, setFormData] = useState<Partial<TestData>>(existingData || {
    customerName: '',
    customerContact: '',
    sampleId: '',
    weight: '',
    purity: '',
    karat: '',
    method: 'XRF Analysis',
    testDate: new Date().toISOString().split('T')[0],
    technician: '',
    remarks: '',
    certificateNumber: `CERT-${Date.now()}`,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const testData: TestData = {
        id: existingData?.id || `test-${Date.now()}`,
        ...formData as TestData,
      };
      onSaveTest(testData);
      setIsSubmitting(false);
      
      if (!existingData) {
        // Reset form for new entry
        setFormData({
          customerName: '',
          customerContact: '',
          sampleId: '',
          weight: '',
          purity: '',
          karat: '',
          method: 'XRF Analysis',
          testDate: new Date().toISOString().split('T')[0],
          technician: '',
          remarks: '',
          certificateNumber: `CERT-${Date.now()}`,
        });
      }
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      customerName: '',
      customerContact: '',
      sampleId: '',
      weight: '',
      purity: '',
      karat: '',
      method: 'XRF Analysis',
      testDate: new Date().toISOString().split('T')[0],
      technician: '',
      remarks: '',
      certificateNumber: `CERT-${Date.now()}`,
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Gem className="w-6 h-6 text-amber-500 mr-3" />
            Gold Testing Form
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
                Customer Information
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Customer Name *
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                  placeholder="Enter customer full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-1" />
                  Contact Number *
                </label>
                <input
                  type="tel"
                  name="customerContact"
                  value={formData.customerContact || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                  placeholder="Enter contact number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Hash className="w-4 h-4 inline mr-1" />
                  Sample ID *
                </label>
                <input
                  type="text"
                  name="sampleId"
                  value={formData.sampleId || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                  placeholder="Enter unique sample ID"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
                Test Details
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Weight className="w-4 h-4 inline mr-1" />
                  Weight (grams) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="weight"
                  value={formData.weight || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                  placeholder="Enter weight in grams"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purity (%) *
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="purity"
                  value={formData.purity || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                  placeholder="Enter purity percentage"
                  min="0"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Karat *
                </label>
                <select
                  name="karat"
                  value={formData.karat || ''}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Karat</option>
                  <option value="10K">10K (41.7%)</option>
                  <option value="14K">14K (58.3%)</option>
                  <option value="18K">18K (75.0%)</option>
                  <option value="22K">22K (91.7%)</option>
                  <option value="24K">24K (99.9%)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Testing Method *
              </label>
              <select
                name="method"
                value={formData.method || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                required
              >
                <option value="XRF Analysis">XRF Analysis</option>
                <option value="Fire Assay">Fire Assay</option>
                <option value="Electronic Gold Tester">Electronic Gold Tester</option>
                <option value="Acid Test">Acid Test</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Test Date *
              </label>
              <input
                type="date"
                name="testDate"
                value={formData.testDate || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Technician Name *
              </label>
              <input
                type="text"
                name="technician"
                value={formData.technician || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                required
                placeholder="Enter technician name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Certificate Number
              </label>
              <input
                type="text"
                name="certificateNumber"
                value={formData.certificateNumber || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                readOnly
                placeholder="Auto-generated"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FileText className="w-4 h-4 inline mr-1" />
              Remarks / Additional Notes
            </label>
            <textarea
              name="remarks"
              value={formData.remarks || ''}
              onChange={handleInputChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              placeholder="Enter any additional remarks or observations"
            />
          </div>

          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg font-medium hover:from-amber-600 hover:to-yellow-600 focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSubmitting ? 'Saving...' : existingData ? 'Update Test' : 'Save Test'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TestingForm;