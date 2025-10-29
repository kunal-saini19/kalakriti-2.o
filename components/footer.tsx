"use client";
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white pt-10 pb-6 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold">Stay Connected with Kalakriti</h2>
          <p className="mt-2 text-gray-400">
            Stay updated with our latest products, updates, and exclusive offers!
          </p>
          <div className="mt-6 flex flex-col md:flex-row justify-center items-center gap-4">
            <input
              type="text"
              placeholder="Your name"
              className="bg-gray-800 text-white px-4 py-2 rounded w-64"
            />
            <input
              type="email"
              placeholder="Your email address"
              className="bg-gray-800 text-white px-4 py-2 rounded w-64"
            />
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded">
              I want to stay tuned →
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid md:grid-cols-3 gap-8 text-gray-300 mb-10">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-2 border-b-2 border-yellow-500 w-fit">
              Quick Links
            </h3>
            <ul className="space-y-2 mt-3">
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold text-white mb-2 border-b-2 border-yellow-500 w-fit">
              Resources
            </h3>
            <ul className="space-y-2 mt-3">
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block pb-1 border-b-2 border-transparent hover:border-yellow-500 transition duration-300"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-bold text-white mb-2 border-b-2 border-yellow-500 w-fit">
              Connect With Us
            </h3>
            <div className="flex space-x-4 mt-3">
              <a href="#" aria-label="Facebook" className="hover:text-[#1877F2] transition">
                <FaFacebookF size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-[#E4405F] transition">
                <FaInstagram size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-[#1DA1F2] transition">
                <FaTwitter size={20} />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-[#FF0000] transition">
                <FaYoutube size={20} />
              </a>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MdEmail className="text-yellow-500" /> contact@example.com
              </div>
              <div className="flex items-center gap-2">
                <MdPhone className="text-yellow-500" /> +1 (555) 123-4567
              </div>
              <div className="flex items-center gap-2">
                <MdLocationOn className="text-yellow-500" /> 123 Main Street, City, Country
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
          © 2025 Kalakriti. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
