import React from 'react';
import { motion } from 'framer-motion';
import { Database, BrainCircuit, Workflow, TrendingUp, Image as ImageIcon } from 'lucide-react';
import img from "../assets/arc.webp"

const HowItWorks = () => {
  const steps = [
    {
      icon: <Database className="w-6 h-6 text-blue-600" />,
      title: "Seamless Data Ingestion",
      description: "You will connect your fragmented data sources to the AIBOUT secure pipeline. The platform is being designed to handle unstructured enterprise data autonomously, eliminating manual prep."
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-purple-600" />,
      title: "Cognitive Mapping",
      description: "The core engine will analyze and structure the ingested data. It is being built to understand complex operational context, going far beyond standard API wrappers."
    },
    {
      icon: <Workflow className="w-6 h-6 text-indigo-600" />,
      title: "Adaptive Execution",
      description: "The platform will deploy intelligent agents tailored to your specific workflows. You will interact with a dynamic interface that anticipates your operational needs."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      title: "Continuous Optimization",
      description: "The system will learn from every interaction. As your startup scales, the foundational architecture is engineered to optimize itself autonomously alongside you."
    }
  ];

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      
      {/* Very light background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span className="text-xs font-semibold text-blue-700 tracking-widest uppercase">
              The Architecture Flow
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            How it will work.
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Complexity handled under the hood. We are engineering a frictionless path from fragmented data to unified, autonomous execution.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Vertical Timeline Steps */}
          <div className="relative">
            {/* Vertical Connecting Line */}
            <div className="absolute left-7 top-10 bottom-10 w-[2px] bg-gray-100">
              <motion.div 
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500 origin-top"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              ></motion.div>
            </div>

            <div className="flex flex-col gap-12">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative flex items-start gap-8"
                >
                  {/* Icon Node */}
                  <div className="shrink-0 w-14 h-14 bg-white border-4 border-gray-50 rounded-2xl shadow-sm flex items-center justify-center relative z-10 group hover:border-blue-50 transition-colors duration-300">
                    <div className="absolute inset-0 bg-blue-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      {step.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-2">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-32"
          >
            {/* IMAGE PLACEHOLDER: 
              Jab aapke paas image aa jaye, is div ko apne <img /> tag se replace kar dena.
              Height aur width apne hisaab se adjust kar lena.
            */}
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center overflow-hidden group hover:bg-gray-100 hover:border-blue-300 transition-colors duration-300">
              

               
                 <img src={img} alt="AIBOUT Architecture" className="absolute inset-0 w-full h-full object-cover rounded-3xl" />
              
            </div>

            {/* Floating context card */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-gray-100 p-5 rounded-2xl shadow-xl flex items-center gap-4">
               <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
               <div>
                 <p className="text-sm font-bold text-gray-900">System Architecture</p>
                 <p className="text-xs text-gray-500">Visualization pending</p>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;