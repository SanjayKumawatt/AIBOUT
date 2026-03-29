import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Layers, Unplug } from 'lucide-react';

const ProblemStatement = () => {
  // Scroll-triggered animation variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <section className="relative py-32 bg-white text-gray-600 selection:bg-purple-500/30 overflow-hidden">
      
      {/* Subtle Light Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          
          {/* Left Column: Sticky Editorial Headline */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 mb-8 shadow-sm">
              <Activity className="w-4 h-4 text-red-500" />
              <span className="text-xs font-semibold text-gray-600 tracking-widest uppercase">
                The Industry Deficit
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
              The AI industry is building on <span className="text-gray-400">borrowed ground.</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed max-w-md">
              Current market solutions prioritize speed over substance. We are discarding the fragile ecosystems of today to engineer the definitive architecture of tomorrow.
            </p>
          </motion.div>

          {/* Right Column: Asymmetric Pain Points */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-7 flex flex-col gap-20 lg:gap-32 mt-12 lg:mt-0"
          >
            
            {/* Pain Point 1 - Pushed slightly right */}
            <motion.div variants={fadeUpVariant} className="md:ml-12 relative group">
              <div className="absolute -left-6 md:-left-12 top-0 h-full w-[1px] bg-gray-200 group-hover:bg-blue-600 transition-colors duration-500"></div>
              <div className="absolute -left-[27px] md:-left-[51px] top-0 w-3 h-3 rounded-full border-2 border-white bg-gray-300 group-hover:bg-blue-500 transition-colors duration-500 shadow-sm"></div>
              
              <Layers className="w-8 h-8 text-blue-600 mb-6" />
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4 tracking-tight">
                The Wrapper Epidemic
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Most AI tools today are simply thin interfaces layered over generic APIs. They lack proprietary depth and foundational logic, leaving a startup vulnerable to upstream changes and incapable of true, long-term differentiation. AIBOUT is being built to break this dependency.
              </p>
            </motion.div>

            {/* Pain Point 2 - Pushed further right to create asymmetry */}
            <motion.div variants={fadeUpVariant} className="md:ml-24 relative group">
              <div className="absolute -left-6 md:-left-12 top-0 h-full w-[1px] bg-gray-200 group-hover:bg-purple-600 transition-colors duration-500"></div>
              <div className="absolute -left-[27px] md:-left-[51px] top-0 w-3 h-3 rounded-full border-2 border-white bg-gray-300 group-hover:bg-purple-500 transition-colors duration-500 shadow-sm"></div>

              <Unplug className="w-8 h-8 text-purple-600 mb-6" />
              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4 tracking-tight">
                Fragmented Intelligence
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Data pipelines, operational workflows, and machine learning models currently exist in isolated silos. Intelligence shouldn't be a bolted-on afterthought. Our infrastructure will ensure that AI is the native, cohesive fabric running through every digital product we develop.
              </p>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;