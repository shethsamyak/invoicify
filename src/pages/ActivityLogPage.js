import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { generatePdfHeader, generatePdfFooter, getTableStyles } from '../utils/pdfGenerator';

const ActivityLogPage = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState('all');
  const [filterUser, setFilterUser] = useState('all');
  const [dateRange, setDateRange] = useState('today');

  // Mock activity log data
  const activityLogs = [
    { id: 1, user: 'Rahul Sharma', userId: 'EMP-001', action: 'CREATE', module: 'Customer', details: 'Created new customer: ABC Corporation', timestamp: '2024-01-15 14:30:25', ip: '192.168.1.100' },
    { id: 2, user: 'Priya Patel', userId: 'EMP-002', action: 'UPDATE', module: 'Invoice', details: 'Updated invoice #INV-2024-001', timestamp: '2024-01-15 13:45:12', ip: '192.168.1.101' },
    { id: 3, user: 'Amit Kumar', userId: 'EMP-003', action: 'DELETE', module: 'Product', details: 'Deleted product: Laptop Dell XPS 13', timestamp: '2024-01-15 12:15:33', ip: '192.168.1.102' },
  ];

  const actions = ['all', 'CREATE', 'UPDATE', 'DELETE', 'VIEW', 'LOGIN', 'LOGOUT', 'EXPORT', 'PRINT', 'BACKUP'];
  const users = ['all', 'Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Neha Singh', 'Vikram Joshi', 'Admin'];

  const filteredLogs = activityLogs.filter(log => {
    const searchTermLower = searchTerm.toLowerCase();
    const matchesSearch = (log?.user?.toLowerCase().includes(searchTermLower) ||
                         log?.details?.toLowerCase().includes(searchTermLower) ||
                         log?.module?.toLowerCase().includes(searchTermLower));
    const matchesAction = filterAction === 'all' || log.action === filterAction;
    const matchesUser = filterUser === 'all' || log.user === filterUser;
    return matchesSearch && matchesAction && matchesUser;
  });

  const stats = {
    today: activityLogs.filter(log => log.timestamp.split(' ')[0] === '2024-01-15').length,
    thisWeek: activityLogs.length,
    thisMonth: activityLogs.length,
    total: activityLogs.length
  };

  const actionStats = actions.slice(1).map(action => ({
    action,
    count: activityLogs.filter(log => log.action === action).length
  }));

  const getActionColor = (action) => {
    switch (action) {
      case 'CREATE': return 'bg-green-100 text-green-800';
      case 'UPDATE': return 'bg-blue-100 text-blue-800';
      case 'DELETE': return 'bg-red-100 text-red-800';
      case 'LOGIN': return 'bg-purple-100 text-purple-800';
      case 'LOGOUT': return 'bg-gray-100 text-gray-800';
      case 'EXPORT': return 'bg-yellow-100 text-yellow-800';
      case 'PRINT': return 'bg-indigo-100 text-indigo-800';
      case 'BACKUP': return 'bg-pink-100 text-pink-800';
      case 'VIEW': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // --- NEW PDF FUNCTION ---
  const generateAuditReport = () => {
    const doc = new jsPDF();
    generatePdfHeader(doc, 'Activity Log Report');
  
    const tableColumn = ["Timestamp", "User", "Action", "Module", "Details"];
    const tableRows = [];
  
    filteredLogs.forEach(log => {
      const logData = [
        log.timestamp,
        log.user,
        log.action,
        log.module,
        log.details
      ];
      tableRows.push(logData);
    });
  
    // Add summary info before the table
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#6B7280'); // subtleTextColor
    doc.text(`Date Range: ${dateRange}`, 20, 58);
    doc.text(`Total Activities: ${filteredLogs.length}`, 70, 58);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      ...getTableStyles(65), // Start table lower
      columnStyles: { // Add text wrapping
        0: { cellWidth: 35 }, // Timestamp
        4: { cellWidth: 70 }  // Details
      }
    });
  
    generatePdfFooter(doc);
    doc.save('activity-log-report.pdf');
  };
  // --- END NEW PDF FUNCTION ---

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Activity Log</h1>
          <button
            onClick={generateAuditReport}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <i className="fas fa-download mr-2"></i>Export PDF
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Today</p>
                <p className="text-3xl font-bold text-gray-900">{stats.today}</p>
              </div>
              <i className="fas fa-calendar-day text-3xl text-blue-500"></i>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">This Week</p>
                <p className="text-3xl font-bold text-gray-900">{stats.thisWeek}</p>
              </div>
              <i className="fas fa-calendar-week text-3xl text-green-500"></i>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-3xl font-bold text-gray-900">{stats.thisMonth}</p>
              </div>
              <i className="fas fa-calendar-alt text-3xl text-purple-500"></i>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <i className="fas fa-history text-3xl text-red-500"></i>
            </div>
          </div>
        </div>

        {/* Action Statistics */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Action Breakdown</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {actionStats.map(stat => (
              <div key={stat.action} className="text-center">
                <div className="text-2xl font-bold text-indigo-600">{stat.count}</div>
                <div className="text-sm text-gray-600">{stat.action}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
              <select
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {actions.map(action => (
                  <option key={action} value={action}>
                    {action === 'all' ? 'All Actions' : action}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">User</label>
              <select
                value={filterUser}
                onChange={(e) => setFilterUser(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {users.map(user => (
                  <option key={user} value={user}>
                    {user === 'all' ? 'All Users' : user}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="all">All Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* Activity Log Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-700">Timestamp</th>
                  <th className="text-left p-4 font-medium text-gray-700">User</th>
                  <th className="text-left p-4 font-medium text-gray-700">Action</th>
                  <th className="text-left p-4 font-medium text-gray-700">Module</th>
                  <th className="text-left p-4 font-medium text-gray-700">Details</th>
                  <th className="text-left p-4 font-medium text-gray-700">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map(log => (
                  <tr key={log.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 text-sm font-mono">{log.timestamp}</td>
                    <td className="p-4">
                      <div>
                        <div className="font-medium text-gray-900">{log.user}</div>
                        <div className="text-sm text-gray-500">{log.userId}</div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActionColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-4 font-medium">{log.module}</td>
                    <td className="p-4 text-sm text-gray-700">{log.details}</td>
                    <td className="p-4 text-sm font-mono">{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <i className="fas fa-search text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-500 mb-2">No activities found</h3>
              <p className="text-gray-400">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityLogPage;