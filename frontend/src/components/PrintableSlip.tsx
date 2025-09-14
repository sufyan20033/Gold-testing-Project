import React from 'react';
import { Printer, Download, Award, Calendar, User, Hash, Weight, Gem } from 'lucide-react';
import type { TestData } from '../types';

interface PrintableSlipProps {
  testData: TestData | null;
}

const PrintableSlip: React.FC<PrintableSlipProps> = ({ testData }) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // In a real application, this would generate a PDF
    alert('PDF download feature would be implemented here');
  };

  if (!testData) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
          <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No Test Data Available</h3>
          <p className="text-gray-500">Please complete a test form to generate a certificate.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <Award className="w-5 h-5 text-amber-500 mr-2" />
            Test Certificate
          </h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleDownload}
              className="flex items-center px-4 py-2 text-blue-600 hover:text-blue-800 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:from-amber-600 hover:to-yellow-600 transition-all"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print
            </button>
          </div>
        </div>

        <div className="p-8 print:p-0">
          <div className="certificate-content">
            {/* Header */}
            <div className="text-center mb-8 print:mb-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full mb-4">
                <Gem className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2 print:text-2xl">
                GOLD TESTING LABORATORY
              </h1>
              <p className="text-lg text-gray-600 print:text-base">Professional Gold Analysis Certificate</p>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto mt-4"></div>
            </div>

            {/* Certificate Info */}
            <div className="grid grid-cols-2 gap-8 mb-8 print:gap-4 print:mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 print:text-base">Certificate Details</h3>
                <div className="space-y-2">
                  <p className="flex items-center text-gray-700">
                    <Hash className="w-4 h-4 mr-2 text-amber-500" />
                    Certificate No: <span className="font-semibold ml-1">{testData.certificateNumber}</span>
                  </p>
                  <p className="flex items-center text-gray-700">
                    <Calendar className="w-4 h-4 mr-2 text-amber-500" />
                    Test Date: <span className="font-semibold ml-1">{new Date(testData.testDate).toLocaleDateString()}</span>
                  </p>
                  <p className="flex items-center text-gray-700">
                    <User className="w-4 h-4 mr-2 text-amber-500" />
                    Technician: <span className="font-semibold ml-1">{testData.technician}</span>
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 print:text-base">Customer Information</h3>
                <div className="space-y-2">
                  <p className="text-gray-700">
                    Name: <span className="font-semibold">{testData.customerName}</span>
                  </p>
                  <p className="text-gray-700">
                    Contact: <span className="font-semibold">{testData.customerContact}</span>
                  </p>
                  <p className="text-gray-700">
                    Sample ID: <span className="font-semibold">{testData.sampleId}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Test Results */}
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-6 mb-8 print:mb-6">
              <h3 className="text-xl font-bold text-center text-gray-900 mb-6 print:text-lg">TEST RESULTS</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 print:gap-4">
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <Weight className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">Weight</p>
                    <p className="text-xl font-bold text-gray-900">{testData.weight}g</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <Gem className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">Purity</p>
                    <p className="text-xl font-bold text-gray-900">{testData.purity}%</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <Award className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">Karat</p>
                    <p className="text-xl font-bold text-gray-900">{testData.karat}</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="w-8 h-8 bg-amber-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">M</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">Method</p>
                    <p className="text-sm font-bold text-gray-900">{testData.method}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            {testData.remarks && (
              <div className="mb-8 print:mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3 print:text-base">Additional Notes</h3>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{testData.remarks}</p>
              </div>
            )}

            {/* Footer */}
            <div className="border-t border-gray-200 pt-6 print:pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">This certificate is issued by:</p>
                  <p className="font-semibold text-gray-900">Gold Testing Laboratory</p>
                  <p className="text-sm text-gray-600">Licensed Testing Facility</p>
                  <p className="text-sm text-gray-600">Certificate ID: {testData.certificateNumber}</p>
                </div>
                
                <div className="text-right print:text-left">
                  <p className="text-sm text-gray-600 mb-2">Authorized Signature:</p>
                  <div className="w-40 h-16 border-b-2 border-gray-300 ml-auto print:ml-0 mb-2"></div>
                  <p className="text-sm text-gray-600">Laboratory Manager</p>
                  <p className="text-xs text-gray-500 mt-2">Generated on: {new Date().toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintableSlip;