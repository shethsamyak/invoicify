import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

const DashboardPage = () => {
  const { user } = useAuth();
  // FIX: Destructure the 'loading' state
  const { invoices, customers, products, addActivity, loading } = useData();

  useEffect(() => {
    // Initialize charts only when data is loaded
    if (!loading) {
      initializeCharts();
    }
    
    // Log dashboard access
    if (user && addActivity) {
      addActivity({
        id: Date.now(),
        user: user.username,
        name: user.name,
        action: 'dashboard_access',
        details: 'User accessed dashboard',
        timestamp: new Date().toISOString(),
        ip: '192.168.1.100',
        severity: 'info'
      });
    }
    // FIX: Add 'loading' to dependency array
  }, [user, addActivity, loading]);

  const initializeCharts = () => {
    if (window.Plotly) {
      // Revenue Chart
      const revenueData = {
        x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        y: [850000, 920000, 1100000, 1050000, 1180000, 1245890],
        type: 'scatter',
        mode: 'lines+markers',
        line: { color: '#6366f1', width: 3 },
        marker: { color: '#6366f1', size: 8 }
      };

      const revenueLayout = {
        title: '',
        xaxis: { title: 'Month' },
        yaxis: { title: 'Revenue (Rs.)' }, 
        margin: { t: 20, r: 20, b: 50, l: 60 },
        font: { family: 'Inter, sans-serif' }
      };
      
      const revenueChartElement = document.getElementById('revenue-chart');
      if (revenueChartElement) {
        window.Plotly.newPlot(revenueChartElement, [revenueData], revenueLayout, {responsive: true});
      }

      // Invoice Status Chart
      const invoiceStatusData = [{
        values: [45, 30, 15, 10],
        labels: ['Paid', 'Pending', 'Overdue', 'Draft'],
        type: 'pie',
        marker: {
          colors: ['#10b981', '#3b82f6', '#f59e0b', '#6b7280']
        }
      }];

      const invoiceStatusLayout = {
        title: '',
        margin: { t: 20, r: 20, b: 20, l: 20 },
        font: { family: 'Inter, sans-serif' }
      };

      const invoiceStatusChartElement = document.getElementById('invoice-status-chart');
      if (invoiceStatusChartElement) {
        window.Plotly.newPlot(invoiceStatusChartElement, invoiceStatusData, invoiceStatusLayout, {responsive: true});
      }
    }
  };

  const formatCurrency = (amount) => {
    if (typeof amount !== 'number') {
      amount = 0;
    }
    const numberFormat = new Intl.NumberFormat('en-IN', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
    return `Rs. ${numberFormat}`;
  };

  // FIX: Add a loading check before trying to render data
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
        <span className="ml-4 text-xl">Loading Data...</span>
      </div>
    );
  }

  // These calculations are now safe because 'loading' is false
  const totalRevenue = invoices.reduce((sum, inv) => sum + (inv.amount || 0), 0);
  const totalCustomers = customers.length;
  const totalProducts = products.length;
  const pendingPayments = invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + (inv.amount || 0), 0);

  return (
    <div className="min-h-full">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your business today.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="metric-card bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
              <p className="text-sm text-green-600">↗ +12.5% from last month</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i className="fas fa-coins text-green-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="metric-card bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Invoices</p>
              <p className="text-2xl font-bold text-gray-900">{invoices.length}</p>
              <p className="text-sm text-blue-600">↗ +8.2% from last month</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i className="fas fa-receipt text-blue-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="metric-card bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold text-gray-900">{totalCustomers}</p>
              <p className="text-sm text-purple-600">↗ +15.3% from last month</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i className="fas fa-users text-purple-600 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="metric-card bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Payments</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(pendingPayments)}</p>
              <p className="text-sm text-orange-600">{invoices.filter(inv => inv.status === 'overdue').length} overdue invoices</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <i className="fas fa-clock text-orange-600 text-xl"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trends</h3>
          <div id="revenue-chart" style={{height: '300px'}}></div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Invoice Status Distribution</h3>
          <div id="invoice-status-chart" style={{height: '300px'}}></div>
        </div>
      </div>

      {/* Recent Activity and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {/* Example Activities */}
            <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <i className="fas fa-check text-green-600 text-sm"></i>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Invoice #INV-2025-001 paid</p>
                <p className="text-xs text-gray-500">{formatCurrency(15000)} received from ABC Corporation - 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="fas fa-plus text-blue-600 text-sm"></i>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">New customer added</p>
                <p className="text-xs text-gray-500">TechStart Pvt Ltd - 4 hours ago</p>
              </div>
            </div>
            {/* End Example Activities */}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/invoices" className="flex items-center space-x-3 p-3 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors">
              <i className="fas fa-plus text-indigo-600"></i>
              <span className="font-medium text-gray-900">Create Invoice</span>
            </Link>
            <Link to="/customers" className="flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <i className="fas fa-user-plus text-green-600"></i>
              <span className="font-medium text-gray-900">Add Customer</span>
            </Link>
            <Link to="/inventory" className="flex items-center space-x-3 p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <i className="fas fa-plus text-purple-600"></i>
              <span className="font-medium text-gray-900">Add Product</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;