import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { generatePdfHeader, generatePdfFooter, getTableStyles, formatCurrency } from '../utils/pdfGenerator';

const InvoicesPage = () => {
  const { user } = useAuth();
  const { invoices, customers, products, addInvoice, updateInvoice, deleteInvoice, addActivity } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);

  const initialFormData = {
    customerId: '', 
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    status: 'draft',
    items: [{ id: 1, name: '', quantity: 1, price: 0 }],
    amount: 0
  };
  
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (user && addActivity) {
      addActivity({
        id: Date.now(),
        user: user.username,
        name: user.name,
        action: 'page_access',
        details: 'Accessed invoices page',
        timestamp: new Date().toISOString(),
        ip: '192.168.1.100',
        severity: 'info'
      });
    }
  }, [user, addActivity]); // Removed formData from dependencies

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    const items = [...formData.items];
    let selectedProduct = null;
    
    if (name === 'quantity' || name === 'price') {
      items[index][name] = parseFloat(value) || 0;
    } else {
      items[index][name] = value;
    }

    if (name === 'name') {
      selectedProduct = products.find(p => p.name === value);
      if (selectedProduct) {
        items[index]['price'] = selectedProduct.price;
        items[index]['productId'] = selectedProduct.id;
        items[index]['taxRate'] = selectedProduct.taxRate || 18;
      }
    }

    setFormData(prev => ({ ...prev, items }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { id: Date.now(), name: '', quantity: 1, price: 0 }]
    }));
  };

  const removeItem = (index) => {
    const items = [...formData.items];
    items.splice(index, 1);
    setFormData(prev => ({ ...prev, items }));
  };

  const calculateTotal = () => {
    return formData.items.reduce((total, item) => {
      return total + (Number(item.quantity) * Number(item.price));
    }, 0);
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'paid': return 'status-paid';
      case 'pending': return 'status-pending';
      case 'overdue': return 'status-overdue';
      case 'draft': return 'status-draft';
      default: return 'status-draft';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newInvoice = {
      invoice_id: `#INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`,
      customerId: parseInt(formData.customerId, 10),
      invoice_date: formData.date,
      due_date: formData.dueDate,
      status: formData.status,
      items: formData.items.map(item => ({
        product_id: item.productId,
        item_name: item.name,
        quantity: item.quantity,
        price: item.price,
        tax: (item.quantity * item.price) * ((item.taxRate || 18) / 100) 
      }))
    };

    if (editingInvoice) {
      // updateInvoice(editingInvoice.id, newInvoice); 
      // ... (add update logic later)
    } else {
      addInvoice(newInvoice); 
      addActivity({
        id: Date.now(),
        user: user.username,
        name: user.name,
        action: 'invoice_created',
        details: `Created invoice ${newInvoice.invoice_id}`,
        timestamp: new Date().toISOString(),
        ip: '192.168.1.100',
        severity: 'info'
      });
    }

    setShowModal(false);
    setEditingInvoice(null);
    setFormData(initialFormData);
  };

  const openEditModal = (invoice) => {
    // Find the full customer object to get the ID
    const customer = customers.find(c => c.name === invoice.customer);
    setEditingInvoice(invoice);
    setFormData({
      ...invoice,
      customerId: customer ? customer.id : '', // Set customerId
      date: new Date(invoice.date).toISOString().split('T')[0], // Format date
      dueDate: new Date(invoice.dueDate).toISOString().split('T')[0], // Format date
      // Use the items array directly from the fetched invoice
      items: (invoice.items && invoice.items.length > 0) ? invoice.items.map(item => ({
        ...item,
        id: item.item_id || Math.random(), // Ensure React key
        name: item.item_name // Ensure 'name' field is populated
      })) : [{ id: 1, name: '', quantity: 1, price: 0 }]
    });
    setShowModal(true);
  };

  const openNewModal = () => {
    setEditingInvoice(null);
    const today = new Date();
    const dueDate = new Date(new Date().setDate(today.getDate() + 30));
    setFormData({
      ...initialFormData,
      date: new Date().toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0]
    });
    setShowModal(true);
  };

  const downloadInvoice = (invoice) => {
    const doc = new jsPDF();
    generatePdfHeader(doc, `Invoice ${invoice.id}`);
  
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#6B7280'); 

    doc.text(`Customer:`, 20, 60);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor('#111827'); 
    doc.text(`${invoice.customer}`, 55, 60);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#6B7280');
    doc.text(`Invoice Date:`, 20, 67);
    doc.setTextColor('#111827');
    doc.text(`${new Date(invoice.date).toLocaleDateString('en-IN')}`, 55, 67);

    doc.setTextColor('#6B7280');
    doc.text(`Due Date:`, 20, 74);
    doc.setTextColor('#111827');
    doc.text(`${new Date(invoice.dueDate).toLocaleDateString('en-IN')}`, 55, 74);

    doc.setTextColor('#6B7280');
    doc.text(`Status:`, 20, 81);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(invoice.status === 'paid' ? '#10B981' : '#EF4444'); 
    doc.text(`${invoice.status.toUpperCase()}`, 55, 81);

    const tableColumn = ["Item", "Quantity", "Price (Rs.)", "Amount (Rs.)"];
    const tableRows = [];

    (invoice.items || []).forEach(item => {
      const itemData = [
        // --- THIS IS THE FIX ---
        // Check for 'item_name' (from backend) or 'name' (from form)
        item.item_name || item.name, 
        // --- END OF FIX ---
        item.quantity,
        item.price || 0, 
        (item.quantity || 0) * (item.price || 0) 
      ];
      tableRows.push(itemData);
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      ...getTableStyles(95), 
      columnStyles: {
        0: { cellWidth: 80 }, 
        2: { halign: 'right' }, 
        3: { halign: 'right' }  
      },
      didParseCell: function (data) {
        if (data.section === 'body' && (data.column.dataKey === 2 || data.column.dataKey === 3)) {
          data.cell.text = [formatCurrency(data.cell.raw)];
        }
      }
    });

    const finalY = doc.lastAutoTable.finalY + 15; 
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor('#111827');
    doc.text(`Total Amount:`, 20, finalY);
    doc.text(`${formatCurrency(invoice.amount)}`, 190, finalY, { align: 'right' });
  
    generatePdfFooter(doc);
    doc.save(`${invoice.id}.pdf`);
    
    if (user && addActivity) {
      addActivity({
        id: Date.now(),
        user: user.username,
        name: user.name,
        action: 'invoice_download',
        details: `Downloaded invoice ${invoice.id} as PDF`,
        timestamp: new Date().toISOString(),
        ip: '192.168.1.100',
        severity: 'info'
      });
    }
  };

  return (
    <div className="min-h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Invoice Management</h1>
          <p className="text-gray-600">Create, manage, and track all your invoices</p>
        </div>
        <button 
          onClick={openNewModal}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg"
        >
          <i className="fas fa-plus mr-2"></i>Create New Invoice
        </button>
      </div>

      {/* Invoices Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {invoices.map(invoice => (
          <div key={invoice.id} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{invoice.id}</h3>
                <p className="text-sm text-gray-600">{invoice.customer}</p>
              </div>
              <span className={`status-badge ${getStatusBadgeClass(invoice.status)}`}>
                {invoice.status.toUpperCase()}
              </span>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Invoice Date:</span>
                <span className="text-sm font-medium">{new Date(invoice.date).toLocaleDateString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Due Date:</span>
                <span className="text-sm font-medium">{new Date(invoice.dueDate).toLocaleDateString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Amount:</span>
                <span className="text-lg font-bold text-indigo-600">{formatCurrency(invoice.amount)}</span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => openEditModal(invoice)}
                className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors"
              >
                <i className="fas fa-edit mr-1"></i>Edit
              </button>
              <button 
                onClick={() => downloadInvoice(invoice)}
                className="flex-1 bg-purple-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-purple-700 transition-colors"
              >
                <i className="fas fa-download mr-1"></i>PDF
              </button>
            </div>
          </div>
        ))}
      </div>

      {invoices.length === 0 && (
        <div className="text-center py-12">
          <i className="fas fa-receipt text-6xl text-gray-300 mb-4"></i>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No invoices yet</h3>
          <p className="text-gray-600 mb-6">Create your first invoice to get started</p>
          <button 
            onClick={openNewModal}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Create First Invoice
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-4xl w-full max-h-screen overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingInvoice ? 'Edit Invoice' : 'Create New Invoice'}
              </h2>
              <button 
                onClick={() => {
                  setShowModal(false);
                  setEditingInvoice(null);
                  setFormData(initialFormData);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Customer</label>
                  <select 
                    name="customerId"
                    value={formData.customerId}
                    onChange={handleChange}
                    required 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="">Select Customer</option>
                    {customers.map(customer => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                  <input 
                    type="date" 
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    required 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select 
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="draft">Draft</option>
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>
              </div>

              {/* --- ITEM LIST SECTION --- */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Items</h3>
                <div className="space-y-3">
                  {formData.items.map((item, index) => (
                    <div key={item.id} className="grid grid-cols-12 gap-3 items-center">
                      <div className="col-span-5">
                        {index === 0 && <label className="block text-sm font-medium text-gray-700 mb-1">Item</label>}
                        <select
                          name="name"
                          value={item.name}
                          onChange={(e) => handleItemChange(index, e)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                          <option value="">Select an item</option>
                          {products.map(p => (
                            <option key={p.id} value={p.name}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-2">
                        {index === 0 && <label className="block text-sm font-medium text-gray-700 mb-1">Qty</label>}
                        <input
                          type="number"
                          name="quantity"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(index, e)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          min="1"
                        />
                      </div>
                      <div className="col-span-2">
                        {index === 0 && <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>}
                        <input
                          type="number"
                          name="price"
                          value={item.price}
                          onChange={(e) => handleItemChange(index, e)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          step="0.01"
                          min="0"
                        />
                      </div>
                      <div className="col-span-2">
                        {index === 0 && <label className="block text-sm font-medium text-gray-700 mb-1">Total</label>}
                        <span className="block py-2 font-medium text-gray-700">
                          {formatCurrency(item.quantity * item.price)}
                        </span>
                      </div>
                      <div className="col-span-1 flex items-end h-full">
                        {formData.items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItem(index)}
                            className="text-red-500 hover:text-red-700 p-2"
                          >
                            <i className="fas fa-trash"></i>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addItem}
                  className="mt-3 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                >
                  <i className="fas fa-plus mr-2"></i>Add Item
                </button>
              </div>

              <div className="flex justify-end bg-gray-50 p-4 rounded-lg">
                <div className="text-right">
                  <span className="text-lg font-medium text-gray-600">Total Amount:</span>
                  <span className="text-2xl font-bold text-gray-900 ml-4">
                    {formatCurrency(calculateTotal())}
                  </span>
                </div>
              </div>
              {/* --- END OF ITEM LIST SECTION --- */}

              <div className="flex justify-end space-x-4">
                <button 
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingInvoice(null);
                    setFormData(initialFormData);
                  }}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  {editingInvoice ? 'Update Invoice' : 'Create Invoice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoicesPage;