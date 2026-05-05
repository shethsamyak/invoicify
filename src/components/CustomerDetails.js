import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { generatePdfHeader, generatePdfFooter, getTableStyles, formatCurrency } from '../utils/pdfGenerator';

const CustomerDetails = ({ customer, onUpdate, onClose }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [transactions, setTransactions] = useState([
    { id: 1, date: '2024-01-15', type: 'Invoice', amount: 15000, status: 'Paid' },
    { id: 2, date: '2024-01-10', type: 'Payment', amount: -5000, status: 'Completed' },
    { id: 3, date: '2024-01-05', type: 'Invoice', amount: 8000, status: 'Pending' },
  ]);

  // --- NEW PDF FUNCTION ---
  const generateStatement = () => {
    const doc = new jsPDF();
    generatePdfHeader(doc, 'Customer Statement');
  
    // Add summary info
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#111827');
    doc.text(`Customer: ${customer.name}`, 20, 58);
    doc.setTextColor('#6B7280');
    doc.text(`Outstanding Balance:`, 20, 65);
    doc.setTextColor('#111827');
    doc.text(`${formatCurrency(customer.outstandingBalance || 0)}`, 65, 65);
  
    const tableColumn = ["Date", "Type", "Amount (Rs.)", "Status"];
    const tableRows = [];
  
    transactions.forEach(t => {
      const row = [
        t.date,
        t.type,
        t.amount, // Pass raw number
        t.status
      ];
      tableRows.push(row);
    });
  
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      ...getTableStyles(75), // Start table lower
      columnStyles: { // Add text wrapping and alignment
        2: { halign: 'right' } // Amount
      },
      // Format currency columns
      didParseCell: function (data) {
        if (data.column.dataKey === 2) {
          data.cell.text = [formatCurrency(data.cell.raw)];
        }
      }
    });
  
    generatePdfFooter(doc);
    doc.save(`${customer.name}-statement.pdf`);
  };
  // --- END NEW PDF FUNCTION ---

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{customer.name}</h2>
              <p className="text-gray-600">Customer Details & History</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex border-b border-gray-200 mb-6">
            {['details', 'transactions', 'statements'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'details' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <i className="fas fa-envelope mr-3 text-gray-500 w-4"></i>
                      <span>{customer.email}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-phone mr-3 text-gray-500 w-4"></i>
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-map-marker-alt mr-3 text-gray-500 w-4 mt-1"></i>
                      <span>{customer.address}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Business Information</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`font-medium ${
                        customer.status === 'active' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {customer.status}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">GSTIN:</span>
                      <span>{customer.gstin || 'Not provided'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Credit Limit:</span>
                      <span>{formatCurrency(customer.creditLimit || 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Terms:</span>
                      <span>{customer.paymentTerms}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-3">Financial Summary</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{formatCurrency(customer.outstandingBalance || 0)}</div>
                    <div className="text-sm text-blue-700">Outstanding</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{formatCurrency(customer.totalSpent || 0)}</div>
                    <div className="text-sm text-green-700">Total Sales</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{customer.totalTransactions || 0}</div>
                    <div className="text-sm text-purple-700">Transactions</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Transaction History</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <i className="fas fa-plus mr-2"></i>Add Transaction
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left p-3 font-medium text-gray-700">Date</th>
                      <th className="text-left p-3 font-medium text-gray-700">Type</th>
                      <th className="text-left p-3 font-medium text-gray-700">Amount</th>
                      <th className="text-left p-3 font-medium text-gray-700">Status</th>
                      <th className="text-left p-3 font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map(transaction => (
                      <tr key={transaction.id} className="border-b border-gray-200">
                        <td className="p-3">{transaction.date}</td>
                        <td className="p-3">{transaction.type}</td>
                        <td className={`p-3 font-medium ${
                          transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {formatCurrency(Math.abs(transaction.amount))}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            transaction.status === 'Paid' ? 'bg-green-100 text-green-800' :
                            transaction.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <button className="text-blue-600 hover:text-blue-800">
                            <i className="fas fa-eye"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'statements' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Account Statements</h3>
                <button
                  onClick={generateStatement}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <i className="fas fa-download mr-2"></i>Download PDF
                </button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 mb-4">
                  Generate and download monthly account statements for this customer.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {['January 2024', 'December 2023', 'November 2023'].map(period => (
                    <div key={period} className="bg-white rounded-lg p-4 border border-gray-200">
                      <h4 className="font-medium text-gray-900 mb-2">{period}</h4>
                      <p className="text-sm text-gray-600 mb-3">Monthly statement</p>
                      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition-colors">
                        <i className="fas fa-download mr-2"></i>Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;