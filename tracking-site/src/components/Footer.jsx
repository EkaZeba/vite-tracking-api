import React from 'react';

const Footer = () => {
  const footerLinks = {
    'Product': ['Tracking', 'API', 'Pricing', 'Status'],
    'Company': ['About', 'Blog', 'Careers', 'Press'],
    'Support': ['Help Center', 'Contact', 'Privacy', 'Terms'],
  };

  return (
    <footer className="bg-primary-800 text-white pt-16 pb-8 border-t-4 border-primary-700">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-2xl">TS</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-primary-100">TrackSync</span>
                <p className="text-primary-300 text-sm">Global Logistics Solutions</p>
              </div>
            </div>
            <p className="text-primary-100 mb-8 max-w-md leading-relaxed">
              Delivering trust and transparency in global logistics. TrackSync ensures your shipments are monitored every step of the way with precision and care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-primary-100 hover:text-primary-300 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-primary-100 hover:text-primary-300 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="text-primary-100 hover:text-primary-300 transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-lg mb-6 text-primary-300 border-b border-gray-800 pb-2">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-primary-100 hover:text-primary-300 transition-colors flex items-center group">
                      <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-12 pb-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h4 className="font-bold text-xl mb-3">Stay Updated</h4>
              <p className="text-primary-100">Subscribe to our newsletter for logistics insights and updates.</p>
            </div>
            <form className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="px-5 py-3 rounded-l-xl bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 w-full md:w-80"
              />
              <button
                type="submit"
                className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-r-xl font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-primary-200 mb-4 md:mb-0 text-sm">
            © {new Date().getFullYear()} TrackSync Logistics. All rights reserved.
          </div>
          <div className="flex space-x-8">
            <a href="#" className="text-primary-200 hover:text-primary-300 text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-primary-200 hover:text-primary-300 text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-primary-200 hover:text-primary-300 text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;