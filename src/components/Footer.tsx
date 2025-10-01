import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl blur-sm"></div>
                <div className="relative w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-black text-xl">R</span>
                </div>
              </div>
              <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">RETROVEZ ENTERPRISE</span>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted destination for premium smartphones, powerful laptops, and essential gadgets.
              We deliver technology that empowers your lifestyle from productivity to entertainment all at unbeatable prices.
            </p>
            <p className="text-gray-300">
              <strong>Mission:</strong> Bridge the gap between innovation and accessibility, ensuring everyone has access to top-quality technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-300 hover:text-white transition-colors">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-gray-300">
              <p>
                <strong>Phone:</strong>  +234 906 403 7231
              </p>
              <p>
                <strong>Email:</strong> info@retrovez-enterprise.com
              </p>
              <p>
                <strong>Address:</strong><br />
                8, HON. OTIOLOWO STREET, OPP. MODEL
                COLLEGE, 1 OKE IRA, AJAH, AJAH, LAGOS
                STATE, NIGERIA
              </p>
            </div>
          </div>
        </div>

        {/* Policies */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Privacy Policy</h4>
              <p className="text-gray-300 text-sm">
                We respect your privacy and ensure your data is secure. Customer data is never sold or shared.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Terms & Conditions</h4>
              <p className="text-gray-300 text-sm">
                All purchases are subject to our warranty, delivery, and return policies.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Return Policy</h4>
              <p className="text-gray-300 text-sm">
                Items may be returned within 5 days if faulty or not as described. Terms & Conditions apply.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-300 text-sm">
            <p>Free delivery in Lagos for orders above ₦300,000</p>
            <p>1-year warranty on selected products • 5-day return policy for eligible items</p>
          </div>
          <div className="text-gray-300 text-sm mt-4 md:mt-0">
            <p>© 2025 www.retrovezenterprise.com — Powered by RETROVEZ ENTERPRISE</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
