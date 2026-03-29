import React from 'react';
import { motion } from 'framer-motion';
import { Database, BrainCircuit, Workflow, ArrowRight, XCircle, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const services = [
    {
      id: "01",
      icon: <Database className="w-8 h-8 text-blue-600" />,
      title: "Foundational Data Architecture",
      audience: "If you are an Enterprise Architect dealing with fragmented, unstructured data silos that paralyze AI deployment...",
      description: "AIBOUT will offer a proprietary ingestion pipeline designed to autonomously clean, structure, and contextualize your enterprise data. This infrastructure is being engineered to ensure that any future AI models operate on a flawless, unified foundation rather than broken schemas.",
      color: "blue",
      // Fresh, working image: Abstract data servers / tech flow
      imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "02",
      icon: <BrainCircuit className="w-8 h-8 text-purple-600" />,
      title: "Domain-Specific Cognitive Engines",
      audience: "If you are a Product Leader dealing with the limitations of generic, context-blind API wrappers...",
      description: "We are building specialized reasoning layers tailored to precise operational complexities. Instead of renting generic intelligence, you will have access to an engine designed to understand the deep, specific nuances of your proprietary workflows and industry demands.",
      color: "purple",
      // Distinct image: Gloved hand interacting with projected data streams
      imageUrl: "https://images.unsplash.com/photo-1593376893114-1aed528d80cf?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "03",
      icon: <Workflow className="w-8 h-8 text-indigo-600" />,
      title: "Adaptive Execution Agents",
      audience: "If you are an Innovation Head dealing with severe manual bottlenecks in multi-step digital operations...",
      description: "The platform is being designed to move beyond mere text generation. AIBOUT will deploy autonomous execution agents capable of navigating complex UI, anticipating operational needs, and executing multi-stage workflows natively within your existing ecosystems.",
      color: "indigo",
      // Distinct image: Person managing complex multi-screen data flows
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans selection:bg-blue-500/30 pb-24">
      
      {/* 1. Page Header (Sharp Opener) */}
      <section className="pt-40 pb-20 px-6 md:px-12 relative overflow-hidden">
        {/* Subtle Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-50/80 to-transparent blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Engineering intelligence <br className="hidden md:block" />
              for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">specific complexity.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium max-w-2xl mx-auto">
              We are not building a one-size-fits-all tool. AIBOUT is being architected to solve deep, structural inefficiencies that generic models cannot reach.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Alternating Service Blocks */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col gap-24 lg:gap-32">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={service.id} 
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
              >
                {/* Text Content */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={isEven ? slideInLeft : slideInRight}
                  className="w-full lg:w-1/2"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-2xl bg-${service.color}-50 border border-${service.color}-100`}>
                      {service.icon}
                    </div>
                    <span className="text-4xl font-mono font-bold text-gray-200 select-none">
                      {service.id}
                    </span>
                  </div>
                  
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight mb-6">
                    {service.title}
                  </h2>
                  
                  {/* The "If you are..." block */}
                  <div className={`pl-5 border-l-2 border-${service.color}-200 mb-6`}>
                    <p className="text-lg font-semibold text-gray-800 leading-snug">
                      {service.audience}
                    </p>
                  </div>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>

                {/* Working Image Placement */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={isEven ? slideInRight : slideInLeft}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative w-full aspect-[4/3] bg-white border border-gray-200 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden group">
                    <img 
                      src={service.imageUrl} 
                      alt={service.title} 
                      className="w-full h-full object-cover rounded-3xl group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    {/* Premium Dark Gradient Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                      <p className="text-white font-mono text-sm font-semibold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                        {service.id} // SYSTEM_PREVIEW
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Scope Boundaries & Closing CTA */}
      <section className="mt-32 border-t border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="bg-gray-50 border border-gray-100 rounded-3xl p-8 md:p-12"
          >
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight mb-4">
                Strict Scope Boundaries
              </h3>
              <p className="text-gray-600">
                To engineer a truly foundational system, we must be explicitly clear about what AIBOUT is not building.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-gray-700">No basic chatbot wrappers or prompt-engineering services.</span>
                </li>
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-gray-700">No generic "AI consulting" without core infrastructure deployment.</span>
                </li>
              </ul>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700">Strict focus on proprietary, secure enterprise reasoning engines.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-gray-700">Commitment to scalable, long-term autonomous architecture.</span>
                </li>
              </ul>
            </div>

            <div className="text-center pt-8 border-t border-gray-200">
              <Link 
                to="/contact"
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white text-lg font-bold rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Tell Us What You Need
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Services;