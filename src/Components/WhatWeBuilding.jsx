import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, Workflow, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhatWeBuilding = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: "easeOut" } 
    }
  };

  const features = [
    {
      icon: <Cpu className="w-6 h-6 text-blue-600" />,
      title: "Proprietary Cognitive Engine",
      description: "We are engineering a core reasoning layer from the ground up. Instead of relying on generic wrappers, this engine is designed to understand deep contextual nuances specific to complex operational workflows. It will act as the brain for all future AIBOUT deployments.",
      badge: "In Development",
      gradient: "from-blue-50 to-transparent"
    },
    {
      icon: <Network className="w-6 h-6 text-purple-600" />,
      title: "Unified Data Architecture",
      description: "Fragmented data silos kill AI efficiency. Our team is building a foundational pipeline that will seamlessly ingest, clean, and structure unstructured enterprise data. It is being structured to ensure that when our AI acts, it does so with a complete, real-time picture.",
      badge: "Architecture Phase",
      gradient: "from-purple-50 to-transparent"
    },
    {
      icon: <Workflow className="w-6 h-6 text-indigo-600" />,
      title: "Adaptive Interface Systems",
      description: "The platform will not force users to learn a new way of working. We are designing dynamic interfaces that will adapt to the user's specific role and intent, anticipating needs rather than just responding to manual commands.",
      badge: "Prototyping",
      gradient: "from-indigo-50 to-transparent"
    }
  ];

  return (
    <section className="relative py-32 bg-[#fafafa] overflow-hidden">
      
      {/* Subtle Animated Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-purple-100/40 rounded-full blur-[150px]"></div>
        {/* Very subtle noise texture for premium feel */}
        <div className="absolute inset-0 opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-4">
            Product Blueprint
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            What we are building.
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We are currently in stealth development, engineering a cohesive ecosystem rather than a single feature. Here is a look at the core infrastructure taking shape behind closed doors.
          </p>
        </motion.div>

        {/* Stacked Cards Layout (Non-standard grid) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              className={`relative bg-white/70 backdrop-blur-xl border border-gray-200 rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 overflow-hidden group ${index % 2 !== 0 ? 'md:ml-12' : 'md:mr-12'}`}
            >
              {/* Internal Gradient Effect */}
              <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${feature.gradient} opacity-50 z-0`}></div>
              
              <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                {/* Icon Box */}
                <div className="shrink-0 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm group-hover:scale-105 transition-transform duration-500">
                  {feature.icon}
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h4 className="text-2xl font-bold text-gray-900 tracking-tight">
                      {feature.title}
                    </h4>
                    <span className="px-3 py-1 text-xs font-semibold bg-gray-100 text-gray-600 rounded-full border border-gray-200">
                      {feature.badge}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Action-Oriented CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-col items-center">
            <Link 
              to="/waitlist"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-semibold rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Register Early Interest
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              {/* Hover sweep effect */}
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
            </Link>
            <p className="mt-4 text-sm text-gray-500 font-medium">
              Join a select group of developers and founders for early platform access.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default WhatWeBuilding;