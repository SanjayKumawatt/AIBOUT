import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, Zap, BrainCircuit, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhoItsFor = () => {
  const personas = [
    {
      icon: <Rocket className="w-6 h-6 text-blue-600" />,
      label: "Technical Founder",
      description: "If you have product-market fit and vast datasets but lack the specialized bandwidth to engineer proprietary AI foundations.",
      focus: "Scaling Architecture",
      color: "blue"
    },
    {
      icon: <Target className="w-6 h-6 text-purple-600" />,
      label: "Product Leader",
      description: "If you are designing AI-first products and need adaptive, cohesive intelligence rather than bolted-on, siloed features.",
      focus: "Adaptive UX",
      color: "purple"
    },
    {
      icon: <Zap className="w-6 h-6 text-indigo-600" />,
      label: "Innovation Head",
      description: "If you are modernizing legacy operations and need to migrate from fragmented workflows to native, autonomous execution.",
      focus: "Operational Efficiency",
      color: "indigo"
    }
  ];

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  return (
    <section className="relative py-32 bg-[#fafafa] overflow-hidden">
      
      {/* Background Subtle Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[30%] left-[10%] w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[120px]"></div>
        <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] bg-purple-100/30 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600"></span>
            <span className="text-xs font-semibold text-gray-600 tracking-widest uppercase">
              Ideal Partnership
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
            We are engineering <br/> foundational systems <span className="text-gray-400">for you.</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our platform is being architected specifically for those ready to move beyond generic AI wrappers toward truly native, proprietary intelligence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          
          {/* Left Column: Persona Cards (Asymmetric Stacking) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-3 flex flex-col gap-10"
          >
            {personas.map((persona, index) => (
              <motion.div 
                key={persona.label}
                variants={cardVariants}
                className={`relative group bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.07)] transition-all duration-500 overflow-hidden ${
                  index % 2 !== 0 ? 'lg:ml-12' : 'lg:mr-12'
                }`}
              >
                {/* Subtle internal gradient effect */}
                <div className={`absolute -inset-1 bg-gradient-to-tr from-${persona.color}-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 rounded-3xl`}></div>
                
                <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-start">
                  {/* Icon Box */}
                  <div className="shrink-0 w-16 h-16 bg-white border border-gray-100 rounded-2xl shadow-sm flex items-center justify-center transition-all duration-500">
                    <div className="relative z-10">
                      {persona.icon}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <p className={`text-sm font-semibold text-${persona.color}-700 uppercase tracking-wider`}>
                        {persona.label}
                      </p>
                      <span className="text-gray-300">|</span>
                      <span className="text-sm font-medium text-gray-500">
                        Focus: {persona.focus}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-semibold text-gray-900 leading-relaxed tracking-tight group-hover:text-gray-950 transition-colors">
                      {persona.description}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div> {/* <-- YE WALI LINE THEEK KI HAI (</motion.div>) */}

          {/* Right Column: Sticky Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 lg:sticky lg:top-32"
          >
            {/* IMAGE PLACEHOLDER */}
            <div className="relative w-full aspect-[3/4] lg:h-[calc(100vh-16rem)] bg-white border border-gray-100 rounded-3xl shadow-2xl p-10 flex flex-col items-center justify-center overflow-hidden group hover:border-blue-100 transition-all duration-500">
              
              <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(59,130,246,0.06)_0%,_transparent_70%)]"></div>

              <BrainCircuit className="w-16 h-16 text-blue-200 mb-6 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-500" />
              <p className="text-gray-900 font-bold font-mono text-center text-lg">
                [ Insert Dashboard / Engineering Concept ]
              </p>
              <p className="text-gray-500 text-sm mt-3 text-center leading-relaxed">
                Suggested content: High-fidelity product mockup or network architecture diagram showing unified intelligence.
              </p>
              
              <div className="absolute bottom-8 left-8 right-8 bg-gray-50 border border-gray-100 rounded-xl p-4 shadow-inner flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <div className="text-sm text-gray-600 font-mono">system_ready: waiting_for_partner</div>
              </div>
            </div>

            {/* CTA below image */}
            <div className="mt-12 text-center lg:text-left">
              <Link 
                to="/waitlist"
                className="group inline-flex items-center gap-2 text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
              >
                Discuss a Partnership
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhoItsFor;