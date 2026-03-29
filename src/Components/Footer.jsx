import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hexagon, MapPin, Globe } from 'lucide-react';
import logo from "../assets/logo2.png"

const Footer = () => {
  // Same as Header
  const navItems = [
    { name: 'Startup', path: '/startup' },
    { name: 'Architecture', path: '/architecture' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];

  // Footer exclusive links
  const legalItems = [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' }
  ];

  return (
    // Replaced solid background with identical animated gradient from CTAStrip
    <motion.footer
      animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
      transition={{ duration: 15, ease: "linear", repeat: Infinity }}
      className="relative text-white border-t border-white/10 selection:bg-white/10 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-[length:200%_200%] overflow-hidden"
    >

      {/* Premium Noise Overlay (same as CTAStrip) */}
      <div className="absolute inset-0 z-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-10 relative z-10">

        {/* Top Asymmetrical Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

          {/* Left Block: Brand & HQ & Description */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <Link to="/" className="flex items-center gap-2 mb-8 group inline-flex">
                <img src={logo} className='h-12' alt="" />
                <span className="text-2xl font-bold tracking-tight text-white flex items-baseline">
                  AIBOUT
                  <span className="w-1.5 h-1.5 rounded-full bg-white ml-1"></span>
                </span>
              </Link>

              <div className="max-w-xl mb-12">
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                  AIBOUT PRIVATE LIMITED
                </h3>
                {/* Company Description added here */}
                <p className="text-base text-blue-100 leading-relaxed font-medium">
                  We are engineering the foundational systems designed to scale innovative companies, modernize data infrastructures, and build digital products aimed at authentic growth. Currently in stealth development.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 mt-8">
              {/* HQ Address Block */}
              <div className="max-w-xs">
                <div className="flex items-center gap-2 mb-3 text-blue-200">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-widest">Headquarters</span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                  At Jawanratwadi, Post Divashi, <br />
                  Divashi Khrud, Satara, Patan, <br />
                  Maharashtra, 415206
                </p>
              </div>

              {/* Domain Block */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-blue-200">
                  <Globe className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-widest">Domain</span>
                </div>
                <a
                  href="https://aiboutai.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white hover:text-white transition-colors underline underline-offset-4 decoration-white/30"
                >
                  aiboutai.in
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Navigation & Legal */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8 lg:pl-12 lg:border-l border-white/10">
            {/* Main Nav */}
            <div>
              <h4 className="text-xs font-semibold text-blue-200 uppercase tracking-widest mb-6">
                Navigation
              </h4>
              <ul className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-sm text-white/90 hover:text-white transition-colors font-medium"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Nav */}
            <div>
              <h4 className="text-xs font-semibold text-blue-200 uppercase tracking-widest mb-6">
                Legal
              </h4>
              <ul className="flex flex-col gap-4">
                {legalItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-sm text-white/90 hover:text-white transition-colors font-medium"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Section: Giant Typography & Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-blue-100 order-2 md:order-1 font-medium">
            © 2026 AIBOUT PRIVATE LIMITED. All rights reserved.
          </p>

          

        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;