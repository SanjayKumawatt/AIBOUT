import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Hexagon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from "../assets/logo.png"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Startup', path: '/startup' },
    { name: 'Architecture', path: '/architecture' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${scrolled ? 'bg-white/80 backdrop-blur-md border-gray-200 py-3 shadow-sm' : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

        {/* Logo Area */}
        <Link to="/" className="flex items-center gap-2 group">
          {/* <Hexagon className="w-8 h-8 text-blue-600 group-hover:text-purple-600 transition-colors duration-300" /> */}
          <img src={logo} className='h-12' alt="" />
          <span className="text-2xl font-bold tracking-tight text-gray-900 flex items-baseline">
            AIBOUT
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 ml-1"></span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          {navItems.map((item, index) => (
            <div key={item.name} className="flex items-center group cursor-pointer">
              <Link
                to={item.path}
                className="hover:text-blue-600 transition-colors duration-200"
              >
                {item.name}
              </Link>
              {index !== navItems.length - 1 && (
                <span className="ml-8 w-1 h-1 rounded-full bg-gray-300 group-hover:bg-blue-600 transition-colors duration-300"></span>
              )}
            </div>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/waitlist"
            className="px-5 py-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-900 text-sm font-semibold transition-all duration-300 hover:shadow-sm"
          >
            Join Developer Waitlist
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-600 hover:text-gray-900 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-lg md:hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 hover:text-blue-600 text-lg font-medium py-2 border-b border-gray-100"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/waitlist"
                onClick={() => setIsOpen(false)}
                className="mt-4 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold transition-colors"
              >
                Join Developer Waitlist
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;