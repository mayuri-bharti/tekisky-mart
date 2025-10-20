import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
   <footer className="bg-gradient-to-r from-[#1E3A8A] via-[#4169E1] to-[#284c78] text-white py-8">

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Column 1 */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Tekisky Mart</h2>
          <p className="text-sm text-gray-300">
            Your one-stop shop for all your daily needs. 
            Quality products, trusted brands, and unbeatable prices.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><Link to="/offers" className="hover:text-white">Offers</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Categories</h3>
          <ul className="space-y-2 text-gray-300">
            <li><Link to="/category/watches" className="hover:text-white">Watches</Link></li>
            <li><Link to="/category/groceries" className="hover:text-white">Groceries</Link></li>
            <li><Link to="/category/perfumes" className="hover:text-white">Perfumes</Link></li>
            <li><Link to="/category/clothes" className="hover:text-white">Clothes</Link></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex flex-col space-y-2 text-gray-300">
            <Link 
              to="https://www.facebook.com/TekiskyMart" 
              target="_blank"
              className="hover:text-blue-400"
            >
              <i className="fab fa-facebook-f mr-2"></i> Facebook
            </Link>
            <Link 
              to="https://www.instagram.com/TekiskyMart" 
              target="_blank"
              className="hover:text-pink-400"
            >
              <i className="fab fa-instagram mr-2"></i> Instagram
            </Link>
            <Link 
              to="https://twitter.com/TekiskyMart" 
              target="_blank"
              className="hover:text-blue-300"
            >
              <i className="fab fa-twitter mr-2"></i> Twitter
            </Link>
            <Link 
              to="https://www.youtube.com/@TekiskyMart" 
              target="_blank"
              className="hover:text-red-400"
            >
              <i className="fab fa-youtube mr-2"></i> YouTube
            </Link>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-400 mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Tekisky Mart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
