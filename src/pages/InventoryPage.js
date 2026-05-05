import React, { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import ProductForm from '../components/ProductForm';
import SupplierForm from '../components/SupplierForm';
import StockAdjustment from '../components/StockAdjustment';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { generatePdfHeader, generatePdfFooter, getTableStyles, formatCurrency } from '../utils/pdfGenerator';

const InventoryPage = () => {
  const { products = [], suppliers = [], addProduct, updateProduct, deleteProduct, addSupplier, updateSupplier, deleteSupplier } = useData();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('products');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showProductForm, setShowProductForm] = useState(false);
  const [showSupplierForm, setShowSupplierForm] = useState(false);
  const [showStockAdjustment, setShowStockAdjustment] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  const categories = ['all', 'Electronics', 'Clothing', 'Food & Beverages', 'Office Supplies', 'Tools', 'Furniture'];

  const filteredProducts = products.filter(product => {
    const searchTermLower = searchTerm.toLowerCase();
    const matchesSearch = (product?.name?.toLowerCase().includes(searchTermLower) ||
                         product?.sku?.toLowerCase().includes(searchTermLower));
    const matchesCategory = filterCategory === 'all' || product?.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredSuppliers = suppliers.filter(supplier => {
    const searchTermLower = searchTerm.toLowerCase();
    return (supplier?.name?.toLowerCase() || '').includes(searchTermLower) ||
           (supplier?.contactEmail?.toLowerCase() || '').includes(searchTermLower);
  });

  const lowStockProducts = products.filter(product => (product.quantity || 0) <= (product.reorderLevel || 0));
  const outOfStockProducts = products.filter(product => (product.quantity || 0) === 0);

  const handleAddProduct = (productData) => {
    addProduct(productData);
    setShowProductForm(false);
  };

  const handleUpdateProduct = (productData) => {
    updateProduct(productData.id, productData);
    setShowProductForm(false); 
    setSelectedProduct(null); 
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(productId);
    }
  };

  const handleAddSupplier = (supplierData) => {
    addSupplier(supplierData);
    setShowSupplierForm(false);
  };

  const handleUpdateSupplier = (supplierData) => {
    updateSupplier(supplierData.id, supplierData);
    setShowSupplierForm(false); 
    setSelectedSupplier(null); 
  };

  const handleDeleteSupplier = (supplierId) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      deleteSupplier(supplierId);
    }
  };

  const generateInventoryReport = () => {
    const doc = new jsPDF();
    generatePdfHeader(doc, 'Inventory Report');
  
    const tableColumn = ["SKU", "Product Name", "Category", "Stock", "Price (₹)", "Total Value (₹)"];
    const tableRows = [];
  
    filteredProducts.forEach(product => {
      // Safely calculate values
      const quantity = product.quantity || 0;
      const price = product.price || 0;
      const totalValue = quantity * price;

      const productData = [
        product.sku || '',
        product.name || '',
        product.category || '',
        quantity,
        price,
        totalValue
      ];
      tableRows.push(productData);
    });
  
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#6B7280'); 
    doc.text(`Total Products: ${products.length}`, 20, 58);
    doc.text(`Low Stock Items: ${lowStockProducts.length}`, 70, 58);
    doc.text(`Out of Stock: ${outOfStockProducts.length}`, 120, 58);
  
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      ...getTableStyles(65), 
      columnStyles: { 
        1: { cellWidth: 50 }, 
        4: { halign: 'right' }, 
        5: { halign: 'right' }  
      },
      didParseCell: function (data) {
        if (data.column.dataKey === 4 || data.column.dataKey === 5) {
          // Use plain number formatting without currency symbols for PDF
          const amount = data.cell.raw || 0;
          data.cell.text = [new Intl.NumberFormat('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }).format(amount)];
        }
      }
    });
  
    generatePdfFooter(doc);
    doc.save('inventory-report.pdf');
  };

  const getStockStatus = (quantity, reorderLevel) => {
    if (!quantity) quantity = 0;
    if (!reorderLevel) reorderLevel = 0;
    if (quantity === 0) return { status: 'Out of Stock', color: 'bg-red-100 text-red-800' };
    if (quantity <= reorderLevel) return { status: 'Low Stock', color: 'bg-yellow-100 text-yellow-800' };
    return { status: 'In Stock', color: 'bg-green-100 text-green-800' };
  };

  const editProductForm = (product) => {
    setSelectedProduct(product);
    setShowProductForm(true);
  };
  
  const openNewProductForm = () => {
    setSelectedProduct(null); 
    setShowProductForm(true);
  };

  const editSupplierForm = (supplier) => {
    setSelectedSupplier(supplier);
    setShowSupplierForm(true);
  };

  const openNewSupplierForm = () => {
    setSelectedSupplier(null);
    setShowSupplierForm(true);
  };

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <div className="flex gap-3">
            <button
              onClick={generateInventoryReport}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <i className="fas fa-download mr-2"></i>Export PDF
            </button>
            {user && user.role !== 'employee' && (
              <>
                <button
                  onClick={openNewProductForm}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  <i className="fas fa-plus mr-2"></i>Add Product
                </button>
                <button
                  onClick={openNewSupplierForm}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  <i className="fas fa-plus mr-2"></i>Add Supplier
                </button>
              </>
            )}
          </div>
        </div>

        {/* Alert Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <i className="fas fa-exclamation-triangle text-red-500 text-2xl mr-3"></i>
              <div>
                <h3 className="font-semibold text-red-900">Out of Stock</h3>
                <p className="text-red-700">{outOfStockProducts.length} products</p>
              </div>
            </div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center">
              <i className="fas fa-exclamation-circle text-yellow-500 text-2xl mr-3"></i>
              <div>
                <h3 className="font-semibold text-yellow-900">Low Stock</h3>
                <p className="text-yellow-700">{lowStockProducts.length} products</p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 text-2xl mr-3"></i>
              <div>
                <h3 className="font-semibold text-green-900">Total Products</h3>
                <p className="text-green-700">{products.length} items</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('products')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'products'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Products ({products.length})
              </button>
              <button
                onClick={() => setActiveTab('suppliers')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'suppliers'
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Suppliers ({suppliers.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'products' && (
              <div>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                  {user && user.role !== 'employee' && (
                    <button
                      onClick={() => setShowStockAdjustment(true)}
                      className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                    >
                      <i className="fas fa-adjust mr-2"></i>Stock Adjustment
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="text-left p-3 font-medium text-gray-700">Product</th>
                        <th className="text-left p-3 font-medium text-gray-700">SKU</th>
                        <th className="text-left p-3 font-medium text-gray-700">Category</th>
                        <th className="text-left p-3 font-medium text-gray-700">Stock</th>
                        <th className="text-left p-3 font-medium text-gray-700">Price</th>
                        <th className="text-left p-3 font-medium text-gray-700">Value</th>
                        <th className="text-left p-3 font-medium text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.length > 0 ? filteredProducts.map(product => {
                        const stockStatus = getStockStatus(product.quantity, product.reorderLevel);
                        return (
                          <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="p-3">
                              <div>
                                <div className="font-medium text-gray-900">{product.name}</div>
                                <div className="text-sm text-gray-500">{product.description}</div>
                              </div>
                            </td>
                            <td className="p-3 font-mono text-sm">{product.sku}</td>
                            <td className="p-3">{product.category}</td>
                            <td className="p-3">
                              <div className="flex items-center">
                                <span className="font-medium mr-2">{product.quantity}</span>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.color}`}>
                                  {stockStatus.status}
                                </span>
                              </div>
                            </td>
                            <td className="p-3">{formatCurrency(product.price)}</td>
                            <td className="p-3 font-medium">{formatCurrency((product.quantity || 0) * (product.price || 0))}</td>
                            <td className="p-3">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => editProductForm(product)}
                                  className="text-blue-600 hover:text-blue-800"
                                  title="View Details"
                                >
                                  <i className="fas fa-eye"></i>
                                </button>
                                {user && user.role !== 'employee' && (
                                  <>
                                    <button
                                      onClick={() => editProductForm(product)}
                                      className="text-yellow-600 hover:text-yellow-800"
                                      title="Edit"
                                    >
                                      <i className="fas fa-edit"></i>
                                    </button>
                                    <button
                                      onClick={() => handleDeleteProduct(product.id)}
                                      className="text-red-600 hover:text-red-800"
                                      title="Delete"
                                    >
                                      <i className="fas fa-trash"></i>
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      }) : null}
                    </tbody>
                  </table>
                </div>

                {filteredProducts.length === 0 && (
                  <div className="text-center py-12">
                    <i className="fas fa-box-open text-6xl text-gray-300 mb-4"></i>
                    <h3 className="text-xl font-semibold text-gray-500 mb-2">No products found</h3>
                    <p className="text-gray-400">Try adjusting your search or add a new product.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'suppliers' && (
              <div>
                <div className="flex gap-4 mb-6">
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="Search suppliers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredSuppliers.map(supplier => (
                    <div key={supplier.id} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold text-gray-900">{supplier.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          supplier.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {supplier.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <i className="fas fa-envelope mr-2 w-4"></i>
                          {supplier.contactEmail}
                        </div>
                        <div className="flex items-center">
                          <i className="fas fa-phone mr-2 w-4"></i>
                          {supplier.contactPhone}
                        </div>
                        <div className="flex items-start">
                          <i className="fas fa-map-marker-alt mr-2 w-4 mt-1"></i>
                          {supplier.address}
                        </div>
                        <div className="flex items-center">
                          <i className="fas fa-handshake mr-2 w-4"></i>
                          {supplier.paymentTerms}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => editSupplierForm(supplier)}
                          className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                        >
                          <i className="fas fa-eye mr-1"></i>View
                        </button>
                        {user && user.role !== 'employee' && (
                          <>
                            <button
                              onClick={() => editSupplierForm(supplier)}
                              className="bg-yellow-600 text-white px-3 py-2 rounded text-sm hover:bg-yellow-700 transition-colors"
                            >
                              <i className="fas fa-edit mr-1"></i>Edit
                            </button>
                            <button
                              onClick={() => handleDeleteSupplier(supplier.id)}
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

                {filteredSuppliers.length === 0 && (
                  <div className="text-center py-12">
                    <i className="fas fa-truck-loading text-6xl text-gray-300 mb-4"></i>
                    <h3 className="text-xl font-semibold text-gray-500 mb-2">No suppliers found</h3>
                    <p className="text-gray-400">Try adjusting your search or add a new supplier.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {showProductForm && (
        <ProductForm
          product={selectedProduct} 
          onSubmit={selectedProduct ? handleUpdateProduct : handleAddProduct}
          onCancel={() => {
            setShowProductForm(false);
            setSelectedProduct(null);
          }}
        />
      )}

      {showSupplierForm && (
        <SupplierForm
          supplier={selectedSupplier} 
          onSubmit={selectedSupplier ? handleUpdateSupplier : handleAddSupplier}
          onCancel={() => {
            setShowSupplierForm(false);
            setSelectedSupplier(null);
          }}
        />
      )}

      {showStockAdjustment && (
        <StockAdjustment
          onClose={() => setShowStockAdjustment(false)}
        />
      )}
    </div>
  );
};

export default InventoryPage;