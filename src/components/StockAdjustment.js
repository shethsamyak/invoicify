import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';

const StockAdjustment = ({ onClose }) => {
  const { products, updateProduct } = useData();
  const [selectedProduct, setSelectedProduct] = useState('');
  const [adjustmentType, setAdjustmentType] = useState('add');
  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedProduct || !quantity || !reason) {
      alert('Please fill in all required fields');
      return;
    }

    // FIX: Convert selectedProduct (which is an ID string) to a number if your IDs are numbers
    const productId = parseInt(selectedProduct, 10);
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const adjustmentQty = parseInt(quantity);
    const newQuantity = adjustmentType === 'add' 
      ? product.quantity + adjustmentQty
      : product.quantity - adjustmentQty;

    if (newQuantity < 0) {
      alert('Cannot reduce stock below zero');
      return;
    }

    // --- THIS IS THE FIX ---
    // The updateProduct function expects two arguments: (id, data)
    // Was: updateProduct({ ...product, quantity: newQuantity });
    // Now:
    updateProduct(product.id, {
      ...product,
      quantity: newQuantity
    });
    // --- END OF FIX ---

    // Log the adjustment (in a real app, this would be sent to the server)
    console.log('Stock Adjustment:', {
      product: product.name,
      type: adjustmentType,
      quantity: adjustmentQty,
      reason,
      notes,
      timestamp: new Date().toISOString()
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Stock Adjustment</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Product
            </label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            >
              <option value="">Choose a product...</option>
              {products.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} (Current: {product.quantity})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adjustment Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="add"
                  checked={adjustmentType === 'add'}
                  onChange={(e) => setAdjustmentType(e.target.value)}
                  className="mr-2"
                />
                <span>Add Stock</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="remove"
                  checked={adjustmentType === 'remove'}
                  onChange={(e) => setAdjustmentType(e.target.value)}
                  className="mr-2"
                />
                <span>Remove Stock</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter quantity"
              min="1"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            >
              <option value="">Select reason...</option>
              <option value="damaged">Damaged Goods</option>
              <option value="expired">Expired Items</option>
              <option value="theft">Theft/Loss</option>
              <option value="return">Customer Return</option>
              <option value="correction">Inventory Correction</option>
              <option value="received">Stock Received</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Additional notes..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Adjust Stock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StockAdjustment;