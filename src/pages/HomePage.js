import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [activeDemo, setActiveDemo] = useState('invoices');

  useEffect(() => {
    // Initialize Vanta.js background
    if (window.VANTA && window.THREE) {
      window.VANTA.BIRDS({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        backgroundColor: 0xf8fafc,
        color1: 0x6366f1,
        color2: 0x8b5cf6,
        birdSize: 1.20,
        wingSpan: 25.00,
        speedLimit: 5.00,
        separation: 20.00,
        alignment: 20.00,
        cohesion: 20.00,
        quantity: 3.00
      });
    }

    // Animate counters
    animateCounters();
  }, []);

  const animateCounters = () => {
    const counters = document.querySelectorAll('.stats-counter');
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      const duration = 2000;
      const start = performance.now();
      
      const update = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * target);
        counter.textContent = current;
        
        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };
      
      requestAnimationFrame(update);
    });
  };

  const demoContent = {
    invoices: {
      title: 'Professional Invoice Creation',
      description: 'Our intuitive invoice creator makes billing a breeze. Add your logo, calculate GST automatically, and send directly to your customer\'s email.',
      features: [
        'Automatic GST calculations',
        'Customizable templates with your branding',
        'Email integration with delivery tracking'
      ]
    },
    customers: {
      title: 'Complete Customer Management',
      description: 'Get a complete 360° view of every customer. See their entire sales history, outstanding payments, and communication logs in a beautiful, easy-to-read profile.',
      features: [
        '360° customer view with purchase history',
        'Credit limit management and tracking',
        'Automated payment reminders'
      ]
    },
    analytics: {
      title: 'Real-time Business Analytics',
      description: 'Make smarter decisions with comprehensive analytics. Track revenue trends, identify your best customers, and monitor business health at a glance.',
      features: [
        'Interactive dashboards with key metrics',
        'Revenue and expense trend analysis',
        'Customer lifetime value tracking'
      ]
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-sm fixed w-full top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">invoicify now</h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="nav-link text-gray-700 hover:text-indigo-600 font-medium">Features</a>
              <a href="#pricing" className="nav-link text-gray-700 hover:text-indigo-600 font-medium">Pricing</a>
              <a href="#demo" className="nav-link text-gray-700 hover:text-indigo-600 font-medium">Demo</a>
              <Link to="/login" className="text-gray-700 hover:text-indigo-600 font-medium">Login</Link>
              <Link to="/dashboard" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">Try for Free</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-gradient pt-16">
        <div id="vanta-bg" className="absolute inset-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Stop Juggling Apps.<br/>
            <span className="text-indigo-600">Start Growing Your Business.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Invoicify Now brings your invoicing, customers, inventory, and analytics into one smart, simple platform. Ditch the spreadsheets and chaos for good.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/dashboard" className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg">
              Start Your Free 30-Day Trial
            </Link>
            <a href="#demo" className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-600 hover:text-white transition-colors">
              View Demo
            </a>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500 mb-8">
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              No credit card required
            </div>
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              Cancel anytime
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto shadow-xl">
            <p className="text-lg font-semibold text-gray-800">
              Trusted by over <span className="stats-counter" data-target="500">0</span>+ businesses to manage ₹<span className="stats-counter" data-target="50">0</span>Cr+ in revenue.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Everything You Need, All in One Place</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Streamline your business operations with our comprehensive suite of tools designed for Indian businesses.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="feature-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-receipt text-2xl text-indigo-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Effortless Invoicing 🧾</h3>
              <p className="text-gray-600 mb-4">Create and send professional, GST-compliant invoices in seconds. Track payments and send automatic reminders so you get paid faster.</p>
              <a href="#" className="text-indigo-600 font-medium hover:text-indigo-700">Learn more →</a>
            </div>
            <div className="feature-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-users text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Smarter Customer Management 👥</h3>
              <p className="text-gray-600 mb-4">Track purchase history, manage credit, and see all communication in one place to build lasting relationships.</p>
              <a href="#" className="text-purple-600 font-medium hover:text-purple-700">Learn more →</a>
            </div>
            <div className="feature-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-boxes text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Automated Inventory 📦</h3>
              <p className="text-gray-600 mb-4">Get real-time stock levels, automated low-stock alerts, and manage suppliers with ease.</p>
              <a href="#" className="text-green-600 font-medium hover:text-green-700">Learn more →</a>
            </div>
            <div className="feature-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-chart-line text-2xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Instant Business Insights 📈</h3>
              <p className="text-gray-600 mb-4">Make smarter decisions with real-time dashboard showing revenue trends and business performance.</p>
              <a href="#" className="text-orange-600 font-medium hover:text-orange-700">Learn more →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">See It In Action</h2>
            <p className="text-xl text-gray-600">Experience how Invoicify Now transforms your business operations</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="space-y-4">
                <button 
                  onClick={() => setActiveDemo('invoices')}
                  className={`demo-btn w-full text-left p-4 rounded-lg shadow-lg transition-all ${activeDemo === 'invoices' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:shadow-xl'}`}
                >
                  <h3 className="font-semibold mb-2">Create Professional Invoices</h3>
                  <p className="text-sm opacity-90">Our intuitive invoice creator makes billing a breeze. Add your logo, calculate GST automatically, and send directly to your customer's email.</p>
                </button>
                <button 
                  onClick={() => setActiveDemo('customers')}
                  className={`demo-btn w-full text-left p-4 rounded-lg shadow-lg transition-all ${activeDemo === 'customers' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:shadow-xl'}`}
                >
                  <h3 className="font-semibold mb-2">Manage Customers with a Click</h3>
                  <p className="text-sm text-gray-600">Get a complete 360° view of every customer. See their entire sales history, outstanding payments, and communication logs.</p>
                </button>
                <button 
                  onClick={() => setActiveDemo('analytics')}
                  className={`demo-btn w-full text-left p-4 rounded-lg shadow-lg transition-all ${activeDemo === 'analytics' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:shadow-xl'}`}
                >
                  <h3 className="font-semibold mb-2">Track Your Business Health</h3>
                  <p className="text-sm text-gray-600">Make smarter decisions with data. Your dashboard visualizes key metrics like monthly revenue and payment statuses in real-time.</p>
                </button>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div id={activeDemo} className="demo-content active fade-in">
                  <img src="https://images.unsplash.com/photo-1554224155-8d044ab0a5a5?w=800&h=400&fit=crop" alt="Demo" className="w-full rounded-lg shadow-md mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{demoContent[activeDemo].title}</h3>
                  <p className="text-gray-600 mb-4">{demoContent[activeDemo].description}</p>
                  <ul className="space-y-2 text-gray-600">
                    {demoContent[activeDemo].features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <i className="fas fa-check text-green-500 mr-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Business Owners Love Invoicify Now</h2>
            <p className="text-xl text-gray-600">Join hundreds of satisfied business owners who've transformed their operations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-50 to-gray-100 p-8 rounded-2xl shadow-lg">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <p className="text-gray-700 mb-6 italic">"Invoicify Now replaced three different apps for us. Our invoicing and inventory are finally in sync, and it has saved us at least 10 hours a week. A total game-changer!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-indigo-600">RP</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Rohan Patel</h4>
                  <p className="text-gray-600">Owner of PrintWorks Co.</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-50 to-gray-100 p-8 rounded-2xl shadow-lg">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <p className="text-gray-700 mb-6 italic">"As a retailer, managing GST and stock levels was a nightmare. This platform automated everything. The reporting is fantastic and helps me understand what's actually selling."</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-purple-600">PS</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Priya Singh</h4>
                  <p className="text-gray-600">Founder of The Urban Store</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-50 to-gray-100 p-8 rounded-2xl shadow-lg">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <p className="text-gray-700 mb-6 italic">"The attendance system is brilliant! Our staff can clock in with QR codes, and the automatic late tracking has improved punctuality significantly. Highly recommended!"</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-green-600">AK</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Arjun Kumar</h4>
                  <p className="text-gray-600">Manager at TechSolutions Pvt Ltd</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl text-indigo-100 mb-8">Join hundreds of businesses streamlining their operations. Your 30-day free trial is just a click away.</p>
          <Link to="/dashboard" className="bg-white text-indigo-600 px-12 py-4 rounded-lg text-xl font-bold hover:bg-gray-100 transition-colors shadow-lg inline-block">
            Start My Free Trial Now
          </Link>
          <p className="text-indigo-100 mt-4 text-sm">No credit card required. Full access to all features. Cancel anytime.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-indigo-400 mb-4">invoicify now</h3>
              <p className="text-gray-400">Complete business management for modern enterprises.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#demo" className="hover:text-white transition-colors">Demo</a></li>
                <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link to="/support" className="hover:text-white transition-colors">Support</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Invoicify Now. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;