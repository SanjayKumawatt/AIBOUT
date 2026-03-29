import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTAStrip = () => {
  return (
    <section className="relative py-24 overflow-hidden flex items-center justify-center">
      
      {/* Animated Gradient Background */}
      <motion.div 
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
        transition={{ duration: 15, ease: "linear", repeat: Infinity }}
        className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-[length:200%_200%] z-0"
      ></motion.div>

      {/* Premium Noise Overlay for Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.08] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Honest Headline */}
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
            Be among the first to know when <br className="hidden md:block" /> AIBOUT launches.
          </h2>
          
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto font-medium">
            We are building the foundational infrastructure for native AI execution. Register your interest to receive critical engineering updates.
          </p>

          <div className="flex flex-col items-center gap-6">
            
            {/* Named CTA Button */}
            <Link 
              to="/contact"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 text-lg font-bold rounded-xl overflow-hidden shadow-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1"
            >
              <span className="relative z-10 flex items-center gap-2">
                Register Early Interest
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              {/* Subtle hover sweep inside the button */}
              <div className="absolute inset-0 h-full w-full bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
            </Link>

            {/* Response Time Note */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center gap-2 text-blue-200 text-sm font-medium"
            >
              <Clock className="w-4 h-4" />
              <span>We respond within one working day.</span>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTAStrip;