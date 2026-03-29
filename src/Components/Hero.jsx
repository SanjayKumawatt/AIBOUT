import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Database, ShieldAlert, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-[#fafafa] overflow-hidden pt-30 pb-25">
      
      {/* Light Animated Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(59,130,246,0.08)_0%,_transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,_rgba(147,51,234,0.05)_0%,_transparent_50%)]"></div>
        
        {/* Animated Orbs (Soft Light) */}
        <motion.div 
          animate={{ y: [0, -20, 0], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-blue-400/10 rounded-full blur-[80px]"
        />
        <motion.div 
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]"
        />
        
        {/* Subtle Tech Noise */}
        <div className="absolute inset-0 opacity-[0.015] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            
            {/* Main Headline */}
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-[4.5rem] leading-[1.1] font-bold text-gray-900 mb-6"
            >
              Smart Next-gen Product-driven <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                AI-Powered
              </span> Tech Solutions
            </motion.h1>

            {/* Honest Startup Subtext */}
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-xl"
            >
              We are engineering foundational systems designed to scale innovative startups, modernize data infrastructures, and build digital products aimed at authentic growth. Currently in stealth development.
            </motion.p>

            {/* Named CTA */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <Link 
                to="/architecture"
                className="px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold transition-all shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)] flex items-center gap-2"
              >
                <Terminal className="w-5 h-5" />
                Preview the Architecture
              </Link>
              
            </motion.div>
          </motion.div>

          {/* Right Side: Visual Element (Light Theme UI Card) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            {/* Depth/Asymmetry Elements */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-blue-200 to-purple-200 rounded-2xl blur-2xl opacity-60"></div>
            
            <div className="relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-2xl">
              {/* Fake Window Header */}
              <div className="flex items-center px-4 py-3 border-b border-gray-100 bg-gray-50/80">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400 border border-red-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400 border border-yellow-500/20"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400 border border-green-500/20"></div>
                </div>
                <div className="mx-auto text-xs text-gray-500 font-mono font-medium">aibout_core_engine.rs</div>
              </div>
              
              {/* Code/Terminal Content */}
              <div className="p-6 font-mono text-sm bg-white">
                <div className="flex items-start gap-4 mb-4">
                  <Database className="w-5 h-5 text-blue-600 mt-1 shrink-0" />
                  <div>
                    <p className="text-gray-800 font-medium">Initializing data pipelines...</p>
                    <p className="text-gray-500 text-xs mt-1">Status: Pre-launch validation</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 mb-4">
                  <Cpu className="w-5 h-5 text-purple-600 mt-1 shrink-0" />
                  <div>
                    <p className="text-gray-800 font-medium">Compiling neural pathways...</p>
                    <p className="text-gray-500 text-xs mt-1">Architecture: Context-Aware</p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-gray-100">
                  <p className="text-gray-600">
                    <span className="text-blue-600 font-bold">❯</span> System readiness: <span className="text-gray-900 font-semibold animate-pulse">Building_</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge for depth */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white border border-gray-100 p-4 rounded-xl shadow-xl flex items-center gap-3 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Terminal className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-900 text-sm font-bold">API Sandbox</p>
                <p className="text-gray-500 text-xs font-medium">Coming Soon</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;