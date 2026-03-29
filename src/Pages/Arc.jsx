import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cpu, Database, Network, Code, ArrowRight, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import img from "../assets/archi.webp"

const Architecture = () => {
  // Framer Motion Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const systemLayers = [
    {
      id: "LAYER_01",
      name: "Data Ingestion Pipeline",
      icon: <Database className="w-6 h-6 text-blue-600" />,
      description: "The foundation. We are building a highly concurrent ingestion layer designed to connect with fragmented enterprise silos. It will automatically sanitize, vectorize, and structure unorganized data streams into a unified format ready for cognitive processing.",
      tech: "Vector Mapping / Secure Connectors"
    },
    {
      id: "LAYER_02",
      name: "Proprietary Cognitive Engine",
      icon: <Cpu className="w-6 h-6 text-purple-600" />,
      description: "The core brain. Moving beyond simple stateless LLM API calls, this engine is being engineered to maintain deep state and operational context. It will analyze the structured data to form logical reasoning paths specific to your business rules.",
      tech: "Context-Aware Reasoning / State Management"
    },
    {
      id: "LAYER_03",
      name: "Autonomous Execution Agents",
      icon: <Network className="w-6 h-6 text-indigo-600" />,
      description: "The action layer. Instead of just generating text, the architecture will deploy agents capable of interacting with your existing APIs and UI components. It is designed to execute multi-step workflows natively and securely.",
      tech: "Action-Driven Agents / Workflow Automation"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans selection:bg-blue-500/30 pb-24">
      
      {/* 1. Page Hero: Technical Opener */}
      <section className="pt-40 pb-16 px-6 md:px-12 relative overflow-hidden">
        {/* Subtle Tech Background */}
        <div className="absolute inset-0 z-0 opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.08)_0%,_transparent_60%)] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 mb-8 shadow-sm">
              <Server className="w-4 h-4 text-purple-600" />
              <span className="text-xs font-semibold text-gray-600 tracking-widest uppercase">
                System Blueprint
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Built for scale. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Engineered for context.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium max-w-2xl mx-auto">
              A transparent look at the infrastructure we are developing. No black boxes. We are architecting a modular, high-performance ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Architecture Diagram Section (Fixed) */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto mb-32 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center items-center overflow-hidden"
        >
          {/* Default Image Size inside flex container */}
          <img src={img} alt="AIBOUT System Architecture" className="max-w-full h-auto" />
        </motion.div>
      </section>

      {/* 3. The Vertical Pipeline (System Layers) */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto mb-32">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative"
        >
          {/* Vertical Connecting Line */}
          <div className="absolute left-8 top-10 bottom-10 w-[2px] bg-gradient-to-b from-blue-100 via-purple-100 to-indigo-100 hidden md:block"></div>

          <div className="flex flex-col gap-16">
            {systemLayers.map((layer) => (
              <motion.div 
                key={layer.id}
                variants={fadeUp}
                className="relative flex flex-col md:flex-row gap-8 md:gap-12 items-start group"
              >
                {/* Node Icon */}
                <div className="shrink-0 relative z-10 flex items-center justify-center w-16 h-16 bg-white border border-gray-200 rounded-2xl shadow-sm group-hover:border-blue-200 group-hover:shadow-md transition-all duration-300">
                  <div className="absolute inset-0 bg-gray-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                  <div className="relative z-10">
                    {layer.icon}
                  </div>
                </div>

                {/* Content Card */}
                <div className="flex-1 bg-white border border-gray-100 rounded-3xl p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-blue-50 transition-all duration-300">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
                      {layer.name}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-gray-50 border border-gray-200 text-xs font-mono text-gray-500 tracking-wider">
                      {layer.id}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {layer.description}
                  </p>
                  
                  {/* Tech Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50/50 rounded-lg text-sm font-medium text-blue-700">
                    <Code className="w-4 h-4" />
                    Focus: {layer.tech}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4. Security & CTA */}
      <section className="px-6 md:px-12 max-w-4xl mx-auto text-center border-t border-gray-200 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Terminal className="w-10 h-10 text-gray-300 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">
            Security & Deployment
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Enterprise intelligence cannot exist without uncompromising security. The architecture is being designed for isolated deployments, ensuring your proprietary data never leaks into public training sets.
          </p>
          
          <Link 
            to="/contact"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white text-lg font-bold rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Request Technical Docs
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
          </Link>
          <p className="mt-4 text-sm text-gray-500 font-medium">
            Docs are currently shared exclusively with waitlist members.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default Architecture;