import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Demo accounts (UPDATED to only keep main 3)
  const demoAccounts = {
    admin: { username: 'admin', password: 'admin123', name: 'Admin User' },
    cashier: { username: 'ramesh', password: 'ramesh123', name: 'Ramesh Kumar' },
    stock_manager: { username: 'manoj', password: 'manoj123', name: 'Manoj Patel' },
  };

  useEffect(() => {
    // If user is already logged in, redirect to dashboard
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    // Auto-fill demo credentials
    if (demoAccounts[role]) {
      setUsername(demoAccounts[role].username);
      setPassword(demoAccounts[role].password);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (!selectedRole) {
      alert('Please select your role to continue.');
      return;
    }

    if (!username || !password) {
      alert('Please enter both username and password.');
      return;
    }

    // Simulate authentication
    const demoUser = demoAccounts[selectedRole];
    if (demoUser && demoUser.username === username && demoUser.password === password) {
      const userData = {
        username: username,
        name: demoUser.name,
        role: selectedRole,
        loginTime: new Date().toISOString()
      };
      
      login(userData);
      
      // Redirect based on role (UPDATED)
      switch(selectedRole) {
        case 'admin':
          navigate('/dashboard');
          break;
        case 'cashier':
          navigate('/invoices');
          break;
        case 'stock_manager':
          navigate('/inventory');
          break;
        default:
          navigate('/dashboard');
      }
    } else {
      alert('Invalid credentials or role mismatch. Please try again or use the demo accounts provided.');
    }
  };

  return (
    <div className="login-gradient min-h-screen flex items-center justify-center p-4">
      {/* MODIFIED: Changed max-w-6xl to max-w-md */}
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-8">
          {/* MODIFIED: Increased title size */}
          <h1 className="text-5xl font-bold text-white mb-2">invoicify now</h1>
          <p className="text-indigo-100">Complete Business Management Platform</p>
        </div>
        
        {/* MODIFIED: Removed grid layout, now just one column */}
        {/* Login Form */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to your account to continue</p>
          </div>

          {/* Role Selection (UPDATED) */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Select Your Role</label>
            {/* MODIFIED: grid-cols-3 now holds the 3 roles */}
            <div className="grid grid-cols-3 gap-3">
              {Object.entries(demoAccounts).map(([role, account]) => (
                <div 
                  key={role}
                  className={`role-card border-2 rounded-lg p-4 text-center cursor-pointer transition-all ${
                    selectedRole === role 
                      ? 'border-indigo-600 bg-indigo-50' 
                      : 'border-gray-200 hover:border-indigo-400'
                  }`}
                  onClick={() => handleRoleSelect(role)}
                >
                  <i className={`fas ${
                    role === 'admin' ? 'fa-crown text-yellow-500' :
                    role === 'cashier' ? 'fa-cash-register text-blue-500' :
                    role ==='stock_manager' ? 'fa-boxes text-green-500' :
                    'fa-user text-gray-500' // Fallback
                  } text-2xl mb-2`}></i>
                  <h3 className="font-semibold text-gray-900 capitalize text-sm">{role.replace('_', ' ')}</h3>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <div className="relative">
                <i className="fas fa-user absolute left-3 top-3 text-gray-400"></i>
                <input 
                  type="text" 
                  id="username" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required 
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <i className="fas fa-lock absolute left-3 top-3 text-gray-400"></i>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  id="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter your password"
                />
                <i 
                  className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} password-toggle absolute right-4 top-3 text-gray-400 cursor-pointer`}
                  onClick={() => setShowPassword(!showPassword)}
                ></i>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-indigo-600 hover:text-indigo-500">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account? 
              <Link to="/dashboard" className="text-indigo-600 hover:text-indigo-500 font-semibold"> Start Free Trial</Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;