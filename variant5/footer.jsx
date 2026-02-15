import React from 'react';

const Footer = ({ theme }) => {
  const primary = `primary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <footer className={`bg-${primary} text-white py-12`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-gray-300 transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-gray-300 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">API</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">Integrations</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-gray-300 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-gray-300 transition-colors">Community</a></li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" aria-label="Facebook">
                <img src="https://via.placeholder.com/24x24?text=F" alt="Facebook" className="w-6 h-6 hover:opacity-75 transition-opacity" />
              </a>
              <a href="#" aria-label="Twitter">
                <img src="https://via.placeholder.com/24x24?text=T" alt="Twitter" className="w-6 h-6 hover:opacity-75 transition-opacity" />
              </a>
              <a href="#" aria-label="LinkedIn">
                <img src="https://via.placeholder.com/24x24?text=L" alt="LinkedIn" className="w-6 h-6 hover:opacity-75 transition-opacity" />
              </a>
              <a href="#" aria-label="Instagram">
                <img src="https://via.placeholder.com/24x24?text=I" alt="Instagram" className="w-6 h-6 hover:opacity-75 transition-opacity" />
              </a>
            </div>
            <p className="text-gray-400">Email: support@rixly.com</p>
            <p className="text-gray-400">Phone: +1 (555) 123-4567</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">&copy; 2023 Rixly. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;