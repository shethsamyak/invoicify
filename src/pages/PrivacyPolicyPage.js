import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicyPage = () => {
  const lastUpdated = 'October 17, 2025';

  const sections = [
    {
      id: 'introduction',
      title: '1. Introduction',
      content: `
        Welcome to invoicify now ("we," "our," or "us"). We are committed to protecting your personal information 
        and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard 
        your information when you use our business management platform.
        
        By accessing or using our services, you acknowledge that you have read and understood this Privacy Policy. 
        If you do not agree with any part of this policy, please do not use our services.
      `
    },
    {
      id: 'information-collection',
      title: '2. Information We Collect',
      content: `
        We collect various types of information to provide and improve our services:
        
        **Personal Information:**
        - Name, email address, phone number, and business contact details
        - Billing address and payment information
        - User credentials and account preferences
        - Business registration details and GST numbers
        
        **Business Data:**
        - Customer and client information
        - Invoice and transaction records
        - Inventory and product details
        - Employee and attendance records
        - Financial and accounting data
        
        **Technical Information:**
        - IP address, browser type, and device identifiers
        - Usage data and interaction logs
        - Cookies and similar tracking technologies
        - Location data (with your consent)
      `
    },
    {
      id: 'how-we-use',
      title: '3. How We Use Your Information',
      content: `
        We use the collected information for various purposes:
        
        **Service Delivery:**
        - To provide and maintain our business management platform
        - To process transactions and generate invoices
        - To manage inventory and track business operations
        - To facilitate attendance tracking and employee management
        
        **Service Improvement:**
        - To develop new features and enhance existing ones
        - To analyze usage patterns and user behavior
        - To conduct research and gather feedback
        - To provide customer support and resolve issues
        
        **Communication:**
        - To send important service-related notifications
        - To provide customer support and respond to inquiries
        - To send updates about new features and improvements
        - To conduct surveys and gather user feedback
        
        **Legal Compliance:**
        - To comply with applicable laws and regulations
        - To respond to legal requests and prevent fraud
        - To enforce our terms of service and policies
        - To protect the rights and safety of our users
      `
    },
    {
      id: 'data-sharing',
      title: '4. Information Sharing and Disclosure',
      content: `
        We do not sell your personal information. We may share information in the following circumstances:
        
        **With Your Consent:**
        - When you explicitly authorize us to share information
        - When you connect third-party services to your account
        - When you share information through our platform features
        
        **Service Providers:**
        - Payment processors for transaction handling
        - Cloud hosting providers for data storage
        - Analytics providers for service improvement
        - Customer support tools and communication platforms
        
        **Legal Requirements:**
        - When required by law or legal process
        - To respond to lawful requests from government authorities
        - To protect our rights, privacy, safety, or property
        - To prevent or investigate possible wrongdoing
        
        **Business Transfers:**
        - In connection with a merger, acquisition, or sale of assets
        - If we undergo bankruptcy or restructuring
        - With appropriate confidentiality and security measures
      `
    },
    {
      id: 'data-security',
      title: '5. Data Security',
      content: `
        We implement appropriate technical and organizational measures to protect your information:
        
        **Security Measures:**
        - Encryption of data in transit and at rest
        - Regular security audits and vulnerability assessments
        - Access controls and authentication mechanisms
        - Secure data storage with industry-standard providers
        - Regular backups and disaster recovery procedures
        
        **Access Controls:**
        - Role-based access to your business data
        - Multi-factor authentication for user accounts
        - Regular review and monitoring of access logs
        - Employee training on data protection practices
        
        **Data Retention:**
        - We retain your data only as long as necessary
        - Account data is retained while your account is active
        - Business data is retained according to your subscription
        - You can request data deletion at any time
      `
    },
    {
      id: 'your-rights',
      title: '6. Your Rights and Choices',
      content: `
        You have certain rights regarding your personal information:
        
        **Access and Correction:**
        - Right to access your personal information
        - Right to correct inaccurate or incomplete data
        - Right to request a copy of your data
        
        **Data Portability:**
        - Right to receive your data in a structured format
        - Right to transfer your data to another service
        - Right to request data export in standard formats
        
        **Deletion and Restrictions:**
        - Right to request deletion of your personal data
        - Right to restrict processing of your information
        - Right to object to certain processing activities
        
        **Marketing Communications:**
        - Right to opt-out of marketing communications
        - Right to manage cookie preferences
        - Right to withdraw consent where applicable
        
        To exercise these rights, please contact us using the information provided below.
      `
    },
    {
      id: 'cookies',
      title: '7. Cookies and Tracking Technologies',
      content: `
        We use cookies and similar technologies to enhance your experience:
        
        **Types of Cookies:**
        - Essential cookies for platform functionality
        - Performance cookies for analytics and improvement
        - Functionality cookies for user preferences
        - Advertising cookies for marketing purposes
        
        **Cookie Management:**
        - You can manage cookie preferences in your browser
        - You can opt-out of non-essential cookies
        - Some features may not function properly without cookies
        - We respect Do Not Track signals where applicable
        
        **Third-Party Cookies:**
        - Our service may include third-party cookies
        - Analytics providers may set their own cookies
        - Social media features may collect information
        - We are not responsible for third-party cookie policies
      `
    },
    {
      id: 'third-party-links',
      title: '8. Third-Party Links and Services',
      content: `
        Our platform may contain links to third-party websites and services:
        
        **External Links:**
        - We are not responsible for third-party privacy practices
        - We recommend reviewing third-party privacy policies
        - Third-party services have their own data collection practices
        - Use of third-party services is at your own risk
        
        **Integrated Services:**
        - Payment processors and financial services
        - Communication and messaging platforms
        - Analytics and performance monitoring tools
        - Cloud storage and hosting providers
        
        We encourage you to review the privacy policies of any third-party services you access through our platform.
      `
    },
    {
      id: 'children-privacy',
      title: '9. Children\'s Privacy',
      content: `
        Our services are not intended for children under the age of 18:
        
        - We do not knowingly collect information from children
        - If you are a parent and believe your child has provided information, please contact us
        - We will promptly delete any information inadvertently collected from children
        - Parents have the right to review and delete their child's information
        
        If you become aware that a child has provided us with personal information without parental consent, 
        please contact us immediately so we can take appropriate action.
      `
    },
    {
      id: 'changes',
      title: '10. Changes to This Privacy Policy',
      content: `
        We may update this Privacy Policy from time to time:
        
        - We will notify you of material changes
        - Changes will be posted on this page with a new effective date
        - We will obtain your consent for material changes where required
        - Continued use of our services constitutes acceptance of changes
        - We encourage you to review this policy periodically
        
        Material changes include:
        - Changes to data collection or usage practices
        - Changes to data sharing or disclosure practices
        - Changes that affect your rights or choices
        - Changes required by law or regulation
      `
    },
    {
      id: 'contact-us',
      title: '11. Contact Us',
      content: `
        If you have questions about this Privacy Policy or our privacy practices, please contact us:
        
        **invoicify now**
        - Email: privacy@invoicify.now
        - Phone: +91 98765 43210
        - Address: 123 Business Park, Tech Hub, Mumbai, Maharashtra 400001, India
        
        **Data Protection Officer:**
        - Name: Data Protection Officer
        - Email: dpo@invoicify.now
        - Phone: +91 91234 56789
        
        If you are not satisfied with our response, you have the right to lodge a complaint with your 
        local data protection authority or regulatory body.
      `
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-indigo-600">invoicify now</Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">Contact</Link>
              <Link to="/support" className="text-gray-700 hover:text-indigo-600 font-medium">Support</Link>
              <Link to="/login" className="text-gray-700 hover:text-indigo-600 font-medium">Login</Link>
              <Link to="/dashboard" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">Try for Free</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl md:text-2xl mb-4 max-w-3xl mx-auto">
            Your privacy is important to us. Learn how we protect your data.
          </p>
          <p className="text-lg text-indigo-100">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Table of Contents */}
          <div className="bg-gray-50 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Table of Contents</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-indigo-600 hover:text-indigo-700 hover:underline block"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </div>

          {/* Policy Sections */}
          <div className="legal-section space-y-12">
            {sections.map((section, index) => (
              <div key={section.id} id={section.id} className="scroll-mt-20">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{section.title}</h2>
                <div className="text-gray-700 whitespace-pre-line leading-relaxed">
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-16 p-8 bg-indigo-50 rounded-xl">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4">Privacy Policy Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-indigo-800 mb-2">What we collect:</h4>
                <ul className="text-indigo-700 space-y-1">
                  <li>• Business and personal contact information</li>
                  <li>• Transaction and financial data</li>
                  <li>• Usage and technical information</li>
                  <li>• Employee and attendance records</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-indigo-800 mb-2">How we protect it:</h4>
                <ul className="text-indigo-700 space-y-1">
                  <li>• Enterprise-grade encryption</li>
                  <li>• Regular security audits</li>
                  <li>• Role-based access controls</li>
                  <li>• Secure cloud infrastructure</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="mt-12 p-8 bg-gray-50 rounded-xl">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Questions About Privacy?</h3>
            <p className="text-gray-600 mb-6">
              If you have any questions about this Privacy Policy or our data practices, 
              please don't hesitate to contact us.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">General Privacy Questions</h4>
                <a href="mailto:privacy@invoicify.now" className="text-indigo-600 hover:text-indigo-700">
                  privacy@invoicify.now
                </a>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Data Protection Officer</h4>
                <a href="mailto:dpo@invoicify.now" className="text-indigo-600 hover:text-indigo-700">
                  dpo@invoicify.now
                </a>
              </div>
            </div>
          </div>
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

export default PrivacyPolicyPage;