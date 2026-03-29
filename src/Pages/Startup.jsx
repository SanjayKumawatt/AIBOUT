import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldAlert, Zap, Network, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import img from "../assets/data.webp"

const Startup = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-blue-500/30 font-sans">
      
      {/* 1. Hero / Opener - Sharp Hook */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        {/* Subtle Animated Background Gradient */}
        <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-blue-50/80 to-transparent pointer-events-none"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-100/40 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 mb-8 shadow-sm">
              <Terminal className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-semibold text-gray-600 tracking-widest uppercase">
                The AIBOUT Vision
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-[1.05] mb-8">
              Intelligence shouldn't be an afterthought. <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                It must be foundational.
              </span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-xl text-gray-600 leading-relaxed max-w-2xl font-medium">
              We are not assembling another thin layer over existing APIs. We are engineering the core reasoning architecture that will power the next generation of autonomous digital products.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 2. The Problem We See & 3. What We Are Building (Asymmetric Layout) */}
      <section className="py-24 bg-white relative border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            {/* Left: Text Content */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="pr-0 lg:pr-12"
            >
              <motion.div variants={fadeUp} className="mb-16 relative">
                <div className="absolute -left-6 md:-left-10 top-2 bottom-2 w-[3px] bg-red-100 rounded-full"></div>
                <div className="flex items-center gap-3 mb-4">
                  <ShieldAlert className="w-6 h-6 text-red-500" />
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight">The Wrapper Epidemic</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  The current market is flooded with fragmented, superficial AI tools. They offer speed but lack context, proprietary depth, and operational security. This fragile ecosystem leaves startups vulnerable to upstream changes. We see a fundamental gap in foundational architecture.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="relative">
                <div className="absolute -left-6 md:-left-10 top-2 bottom-2 w-[3px] bg-blue-100 rounded-full"></div>
                <div className="flex items-center gap-3 mb-4">
                  <Network className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Engineering the Core</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  To solve this, AIBOUT is being built as a deeply integrated reasoning layer. We will provide secure data pipelines and adaptive execution models. Our architecture is designed to understand enterprise context natively, ensuring that when our system acts, it does so with complete intelligence.
                </p>
              </motion.div>
            </motion.div>

            {/* Right: Image Placeholder */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full aspect-square md:aspect-[4/3] bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center overflow-hidden group hover:bg-gray-100 hover:border-blue-300 transition-colors duration-300"
            >
              <img src={img} alt="" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. The Team / Founding Intent */}
      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid lg:grid-cols-12 gap-12"
          >
            <motion.div variants={fadeUp} className="lg:col-span-4">
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">
                Founding Intent
              </h2>
              <p className="text-gray-500 font-medium">
                Driven by technical necessity.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="lg:col-span-8 lg:pl-12 lg:border-l border-gray-200">
              <div className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium space-y-8">
                <p>
                  This startup was not born out of a desire to catch a trend. It originated from the frustration of dealing with brittle systems and fragmented logic. 
                </p>
                <p>
                  We are building AIBOUT because we know what happens when technology scales without a solid foundation. Our intent is singular: to engineer a deeply capable, scalable reasoning engine that treats context as a first-class citizen. No shortcuts. No inflated claims. Just pure, foundational engineering.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. Incorporation Note & 6. CTA */}
      <section className="py-24 bg-white relative border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Zap className="w-8 h-8 text-blue-600 mx-auto mb-8" />
            <h2 className="text-4xl font-bold text-gray-900 tracking-tight mb-8">
              Join the development journey.
            </h2>
            
            <Link 
              to="/contact"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white text-lg font-bold rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start the Conversation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
            </Link>

          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default Startup;