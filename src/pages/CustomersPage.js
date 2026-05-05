import React, { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import CustomerForm from '../components/CustomerForm';
import CustomerDetails from '../components/CustomerDetails';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { generatePdfHeader, generatePdfFooter, getTableStyles, formatCurrency } from '../utils/pdfGenerator';


const CustomersPage = () => {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useData();
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [viewingCustomer, setViewingCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredCustomers = customers.filter(customer => {
    const searchTermLower = searchTerm.toLowerCase();
    const matchesSearch = (customer?.name?.toLowerCase().includes(searchTermLower) ||
                         customer?.email?.toLowerCase().includes(searchTermLower) ||
                         (customer?.phone || '').includes(searchTermLower)); 
    
    if (filterType === 'all') return matchesSearch;
    if (filterType === 'active') return matchesSearch && customer.status === 'active';
    if (filterType === 'inactive') return matchesSearch && customer.status === 'inactive';
    return matchesSearch;
  });

  const handleAddCustomer = (customerData) => {
    addCustomer(customerData);
    setShowForm(false);
  };

  const handleUpdateCustomer = (customerData) => {
    updateCustomer(customerData.id, customerData);
    setShowForm(false);
    setSelectedCustomer(null);
    setViewingCustomer(null);
  };

  const handleDeleteCustomer = (customerId) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      deleteCustomer(customerId);
    }
  };

  const generateCustomerReport = () => {
    const doc = new jsPDF();
    generatePdfHeader(doc, 'Customer Report');
  
    const tableColumn = ["ID", "Name", "Email", "Phone", "Status", "Total Spent"];
    const tableRows = [];
  
    filteredCustomers.forEach(customer => {
      const customerData = [
        customer.id,
        customer.name,
        customer.email,
        customer.phone,
        customer.status,
        customer.totalSpent || 0 // Pass raw number
      ];
      tableRows.push(customerData);
    });

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#6B7280'); 
    doc.text(`Total Customers: ${customers.length}`, 20, 58);
    doc.text(`Active Customers: ${customers.filter(c => c.status === 'active').length}`, 70, 58);
  
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      ...getTableStyles(65), 
      columnStyles: { 
        1: { cellWidth: 40 }, 
        2: { cellWidth: 50 }, 
        5: { halign: 'right', cellWidth: 30 } 
      },
      // FIX: Added data.section === 'body'
      didParseCell: function (data) {
        if (data.section === 'body' && data.column.dataKey === 5) {
          data.cell.text = [formatCurrency(data.cell.raw)];
        }
      }
    });
  
    generatePdfFooter(doc);
    doc.save('customer-report.pdf');
  };

  const openEditForm = (customer) => {
    setSelectedCustomer(customer);
    setViewingCustomer(null);
    setShowForm(true);
  };
  
  const openDetailsModal = (customer) => {
    setViewingCustomer(customer);
    setShowForm(false);
  };

  const openNewForm = () => {
    setSelectedCustomer(null); 
    setShowForm(true);
  };

  return (
    <div className="bg-gray-50 min-h-full"> 
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
          {/* FIX: Safe conditional rendering */}
          {user && user.role !== 'employee' && (
            <button
              onClick={openNewForm}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <i className="fas fa-plus mr-2"></i>Add Customer
            </button>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="all">All Customers</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <button
              onClick={generateCustomerReport}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <i className="fas fa-download mr-2"></i>Export PDF
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCustomers.map(customer => (
              <div key={customer.id} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    customer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {customer.status}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <i className="fas fa-envelope mr-2 w-4"></i>
                    {customer.email}
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-phone mr-2 w-4"></i>
                    {customer.phone}
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-map-marker-alt mr-2 w-4"></i>
                    {customer.address}
                  </div>
                  <div className="flex items-center">
                    {/* FIX: Updated icon */}
                    <i className="fas fa-coins mr-2 w-4"></i>
                    Outstanding: {formatCurrency(customer.outstandingBalance || 0)}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openDetailsModal(customer)}
                    className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                  >
                    <i className="fas fa-eye mr-1"></i>View
                  </button>
                  {/* FIX: Safe conditional rendering */}
                  {user && user.role !== 'employee' && (
                    <>
                      <button
                        onClick={() => openEditForm(customer)}
                        className="bg-yellow-600 text-white px-3 py-2 rounded text-sm hover:bg-yellow-700 transition-colors"
                      >
                        <i className="fas fa-edit mr-1"></i>Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCustomer(customer.id)}
                        className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors"
                      >
                        <i className="fas fa-trash mr-1"></i>Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* FIX: Safe conditional rendering (use > 0) */}
          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <i className="fas fa-users text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-500 mb-2">No customers found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <CustomerForm
          customer={selectedCustomer} 
          onSubmit={selectedCustomer ? handleUpdateCustomer : handleAddCustomer}
          onCancel={() => {
            setShowForm(false);
            setSelectedCustomer(null);
          }}
        />
      )}

      {viewingCustomer && (
        <CustomerDetails
          customer={viewingCustomer}
          onUpdate={handleUpdateCustomer}
          onClose={() => setViewingCustomer(null)}
        />
      )}
    </div>
  );
};

export default CustomersPage;