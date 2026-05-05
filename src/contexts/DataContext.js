import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DataContext = createContext();
const API_URL = 'http://localhost:3001/api'; // Your backend server

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [invoices, setInvoices] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Fetch data from the API on load
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Use Promise.all to fetch all data in parallel
      const [customersRes, productsRes, suppliersRes, invoicesRes] = await Promise.all([
        fetch(`${API_URL}/customers`),
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/suppliers`),
        fetch(`${API_URL}/invoices`)
      ]);

      const customersData = await customersRes.json();
      setCustomers(Array.isArray(customersData) ? customersData : []);

      const productsData = await productsRes.json();
      setProducts(Array.isArray(productsData) ? productsData : []);

      const suppliersData = await suppliersRes.json();
      setSuppliers(Array.isArray(suppliersData) ? suppliersData : []);
      
      const invoicesData = await invoicesRes.json();
      setInvoices(Array.isArray(invoicesData) ? invoicesData : []);

    } catch (error) {
      console.error("Failed to fetch data:", error);
      // Ensure state is still an array on error
      setCustomers([]);
      setProducts([]);
      setSuppliers([]);
      setInvoices([]);
      setActivities([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);


  // --- Helper for API requests ---
  const apiRequest = async (endpoint, method, body) => {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : null,
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || `API request failed: ${method} ${endpoint}`);
      }
      if (method === 'DELETE') {
        return true; // No content expected
      }
      return await response.json();
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  // --- CRUD Operations (NOW IMPLEMENTED) ---
  
  // --- FIX: Implemented addInvoice ---
  const addInvoice = useCallback(async (invoice) => {
    const newInvoice = await apiRequest('/invoices', 'POST', invoice);
    if (newInvoice) {
      // Add the new invoice (returned from the server) to the state
      setInvoices(prev => [newInvoice, ...prev]);
    }
  }, []);

  const updateInvoice = useCallback(async (id, updatedInvoice) => {
    const returnedInvoice = await apiRequest(`/invoices/${id}`, 'PUT', updatedInvoice);
    if (returnedInvoice) {
      setInvoices(prev => prev.map(inv => inv.id === id ? returnedInvoice : inv));
    }
  }, []);

  const deleteInvoice = useCallback(async (id) => {
    if (await apiRequest(`/invoices/${id}`, 'DELETE')) {
      setInvoices(prev => prev.filter(inv => inv.id !== id));
    }
  }, []);

  const addCustomer = useCallback(async (customer) => {
    const newCustomer = await apiRequest('/customers', 'POST', customer);
    if (newCustomer) {
      setCustomers(prev => [...prev, newCustomer]);
    }
  }, []);

  const updateCustomer = useCallback(async (id, updatedCustomer) => {
    const returnedCustomer = await apiRequest(`/customers/${id}`, 'PUT', updatedCustomer);
    if (returnedCustomer) {
      setCustomers(prev => prev.map(cust => cust.id === id ? returnedCustomer : cust));
    }
  }, []);

  const deleteCustomer = useCallback(async (id) => {
    if (await apiRequest(`/customers/${id}`, 'DELETE')) {
      setCustomers(prev => prev.filter(cust => cust.id !== id));
    }
  }, []);
  
  const addProduct = useCallback(async (product) => {
    const newProduct = await apiRequest('/products', 'POST', product);
    if (newProduct) {
      setProducts(prev => [...prev, newProduct]);
    }
  }, []);

  const updateProduct = useCallback(async (id, updatedProduct) => {
    const returnedProduct = await apiRequest(`/products/${id}`, 'PUT', updatedProduct);
    if (returnedProduct) {
      setProducts(prev => prev.map(p => p.id === id ? returnedProduct : p));
    }
  }, []);

  const deleteProduct = useCallback(async (id) => {
    if (await apiRequest(`/products/${id}`, 'DELETE')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  }, []);
  
  const addSupplier = useCallback(async (supplier) => {
    const newSupplier = await apiRequest('/suppliers', 'POST', supplier);
    if (newSupplier) {
      setSuppliers(prev => [...prev, newSupplier]);
    }
  }, []);

  const updateSupplier = useCallback(async (id, updatedSupplier) => {
    const returnedSupplier = await apiRequest(`/suppliers/${id}`, 'PUT', updatedSupplier);
    if (returnedSupplier) {
      setSuppliers(prev => prev.map(s => s.id === id ? returnedSupplier : s));
    }
  }, []);

  const deleteSupplier = useCallback(async (id) => {
    if (await apiRequest(`/suppliers/${id}`, 'DELETE')) {
      setSuppliers(prev => prev.filter(s => s.id !== id));
    }
  }, []);
  
  const addActivity = useCallback(async (activity) => {
    setActivities(prev => [activity, ...prev.slice(0, 49)]);
  }, []);

  const value = {
    invoices,
    customers,
    products,
    suppliers,
    activities,
    loading,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    addProduct,
    updateProduct,
    deleteProduct,
    addSupplier,
    updateSupplier,
    deleteSupplier,
    addActivity
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};