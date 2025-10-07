import React from "react";
import { FaArrowUp, FaFacebook,  } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-900 border-t border-pink-700/50 text-gray-300 pt-12 pb-8 relative">
      {/* Logo */}
      <div className="w-20 h-20 mx-auto mb-6 overflow-hidden">
        <img className="h-full w-full object-cover" src="images/logo.png" alt="Salon Logo" />
      </div>

      {/* Footer Grid */}
      <div className="container mx-auto px-6 grid gap-12 md:grid-cols-4 sm:grid-cols-2 grid-cols-1">
        {/* About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Royal Beauty Salon</h2>
          <p className="text-gray-400">
            Where beauty meets perfection. Experience luxury salon services designed to make you shine.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-pink-400">Home</Link></li>
            <li><Link to="/about" className="hover:text-pink-400">About</Link></li>
            <li><Link to="/services" className="hover:text-pink-400">Services</Link></li>
            <li><Link to="/contact" className="hover:text-pink-400">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2"><Phone className="w-5 h-5 text-pink-500" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail className="w-5 h-5 text-pink-500" /> info@royalsalon.com</li>
            <li className="flex items-center gap-2"><MapPin className="w-5 h-5 text-pink-500" /> 123 Beauty Street, Mumbai</li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Opening Hours</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><Clock className="w-5 h-5 text-pink-500" /> Mon - Sat: 10:00 AM - 8:00 PM</li>
            <li className="flex items-center gap-2"><Clock className="w-5 h-5 text-pink-500" /> Sunday: Closed</li>
          </ul>
        </div>

      <div className=" text-center">
  <button className="absolute left-1/2 transform -translate-x-1/2">
    <Link
      to="https://myportfolio14355.netlify.app/"
      className="px-2 py-2 text-xs bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition"
    >
      Back to Portfolio
    </Link>
  </button>
</div>

      </div>

      {/* Social + Copyright */}
      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center px-6 text-center gap-4 relative">
        {/* Social Media */}
        <div className="flex gap-4">
          <a href="#" className="hover:text-pink-400"><FaFacebook className="w-5 h-5" /></a>
          <a href="#" className="hover:text-pink-400"><BsInstagram className="w-5 h-5" /></a>
          <a href="#" className="hover:text-pink-400"><BsTwitter className="w-5 h-5" /></a>
        </div>

        {/* Back to top button */}
   <div className="absolute right-6 bottom-15">
  <button
    onClick={scrollToTop}
    className="group cursor-pointer text-xl bg-pink-600/60 hover:bg-pink-700 text-zinc-300 p-3 rounded-full shadow-lg transition relative"
  >
    <FaArrowUp />

    {/* Custom tooltip */}
    <span className="absolute bottom-full w-0 overflow-hidden h-0 mb-2 left-1/2 translate-y-5 -translate-x-1/2  opacity-0 group-hover:opacity-100 group-hover:-translate-y-2  group-hover:w-fit group-hover:h-fit rounded-full transition-all ease-in-out duration-500 bg-pink-700 text-white text-xs  px-2 mr-10 py-1 whitespace-nowrap">
      Back to Top
    </span>
  </button>
</div>




        {/* Copyright */}
        <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Royal Beauty Salon. All rights reserved.</p>

        {/* Designed & Developed */}
        <p className="text-gray-400 text-sm flex items-center gap-1">
          Designed & Developed by <span className="text-white font-medium">Paras Kir</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
