"use client";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">BrainSprout</h2>
          <p className="mt-3 text-gray-400 text-sm">
            Growing knowledge, creativity, and innovation—one mind at a time.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a href="" className="hover:text-gray-300 text-xl"><FaFacebookF /></a>
            <a href="" className="hover:text-gray-300 text-xl"><FaTwitter /></a>
            <a href="" className="hover:text-gray-300 text-xl"><FaInstagram /></a>
            <a href="" className="hover:text-gray-300 text-xl"><FaLinkedinIn /></a>
            <a href="" className="hover:text-gray-300 text-xl"><FaYoutube /></a>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white">Learning Hub</a></li>
            <li><a href="#" className="hover:text-white">Tutorials</a></li>
            <li><a href="#" className="hover:text-white">Docs</a></li>
            <li><a href="#" className="hover:text-white">Community</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-sm text-gray-400 mb-3">
            Stay updated with the latest insights & resources.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="px-3 py-2 bg-gray-900 border border-gray-700 rounded-l-lg text-white text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="bg-amber-500 text-black hover:bg-amber-700 px-4 rounded-r-lg text-sm"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 text-sm mt-12 border-t border-gray-800 pt-5">
        © {new Date().getFullYear()} BrainSprout. All rights reserved.
      </div>
    </footer>
  );
}
