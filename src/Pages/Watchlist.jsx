import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, Terminal, Cpu, ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Waitlist = () => {
  const [formData, setFormData] = useState({ name: '', email: '', role: '', usecase: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay for processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans selection:bg-blue-500/30 pb-24">
      
      {/* 1. Page Header */}
      <section className="pt-40 pb-16 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-to-b from-blue-50/80 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 mb-8 shadow-sm">
              <Key className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-semibold text-gray-600 tracking-widest uppercase">
                Developer Access
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Join the foundation.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
              We are rolling out sandbox access in restricted batches to ensure absolute architectural stability. Register your interest to secure priority API provisioning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Waitlist Details & Form */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-12 items-start">
          
          {/* Left Column: The Process */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:col-span-5 flex flex-col gap-10"
          >
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
              The Rollout Protocol
            </h3>
            
            <div className="flex flex-col gap-8 relative">
              {/* Connecting Line */}
              <div className="absolute left-6 top-8 bottom-8 w-[2px] bg-gray-100 hidden md:block"></div>

              <div className="flex items-start gap-5 relative z-10">
                <div className="shrink-0 w-12 h-12 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center shadow-sm">
                  <Terminal className="w-5 h-5 text-gray-400" />
                </div>
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-gray-900 mb-1">1. Registration</h4>
                  <p className="text-gray-600 font-medium">Submit your architectural requirements and compute scope.</p>
                </div>
              </div>

              <div className="flex items-start gap-5 relative z-10">
                <div className="shrink-0 w-12 h-12 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-gray-400" />
                </div>
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-gray-900 mb-1">2. Technical Review</h4>
                  <p className="text-gray-600 font-medium">Our engineering team reviews your use case to ensure platform alignment.</p>
                </div>
              </div>

              <div className="flex items-start gap-5 relative z-10">
                <div className="shrink-0 w-12 h-12 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center shadow-sm">
                  <Cpu className="w-5 h-5 text-gray-400" />
                </div>
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-gray-900 mb-1">3. Sandbox Provisioning</h4>
                  <p className="text-gray-600 font-medium">Once approved, you will receive secure API keys and complete documentation access.</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-blue-50/50 border border-blue-100 rounded-2xl mt-4">
              <div className="flex items-center gap-3 mb-2">
                <Lock className="w-4 h-4 text-blue-600" />
                <h5 className="font-semibold text-blue-900">Stealth Phase</h5>
              </div>
              <p className="text-sm text-blue-800 leading-relaxed">
                Documentation and repository access are strictly locked behind our developer portal. Public endpoints are not yet available.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-gray-200 rounded-[2.5rem] p-8 md:p-12 shadow-[0_8px_40px_rgb(0,0,0,0.04)] relative overflow-hidden min-h-[550px] flex items-center justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="waitlist-form"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    transition={{ duration: 0.4 }}
                    onSubmit={handleSubmit}
                    className="w-full flex flex-col gap-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-sm font-semibold text-gray-700">Full Name</label>
                        <input 
                          type="text" id="name" name="name" required
                          value={formData.name} onChange={handleChange}
                          placeholder="Alan Turing"
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-900 placeholder-gray-400"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-semibold text-gray-700">Work Email</label>
                        <input 
                          type="email" id="email" name="email" required
                          value={formData.email} onChange={handleChange}
                          placeholder="alan@startup.com"
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-900 placeholder-gray-400"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="role" className="text-sm font-semibold text-gray-700">Primary Role</label>
                      <select 
                        id="role" name="role" required
                        value={formData.role} onChange={handleChange}
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-900 appearance-none"
                      >
                        <option value="" disabled>Select your focus...</option>
                        <option value="technical_founder">Technical Founder</option>
                        <option value="product_leader">Product Leader</option>
                        <option value="ai_engineer">AI / ML Engineer</option>
                        <option value="enterprise_architect">Enterprise Architect</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="usecase" className="text-sm font-semibold text-gray-700">Anticipated Use Case</label>
                      <textarea 
                        id="usecase" name="usecase" required
                        value={formData.usecase} onChange={handleChange}
                        rows="3"
                        placeholder="Briefly describe the data pipeline or workflow you intend to build..."
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-900 placeholder-gray-400 resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full flex justify-center items-center gap-2 px-8 py-5 bg-blue-600 text-white text-lg font-bold rounded-xl overflow-hidden shadow-lg hover:shadow-blue-600/30 transition-all duration-300 disabled:opacity-80 disabled:cursor-not-allowed mt-2"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Encrypting & Submitting...
                          </>
                        ) : (
                          <>
                            Secure My Place
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </span>
                      {!isSubmitting && (
                        <div className="absolute inset-0 h-full w-full bg-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                      )}
                    </button>
                    
                    <p className="text-center text-xs text-gray-500 mt-2">
                      No spam. We only send critical platform updates.
                    </p>
                  </motion.form>
                ) : (
                  // Success State UI
                  <motion.div 
                    key="waitlist-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
                    className="flex flex-col items-center justify-center text-center w-full max-w-sm"
                  >
                    <div className="w-20 h-20 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
                      <CheckCircle2 className="w-10 h-10 text-blue-600" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">
                      Priority Registered
                    </h3>
                    <p className="text-gray-600 leading-relaxed font-medium mb-8">
                      Your architecture request has been securely logged. We will reach out to the provided email when the next batch of sandbox keys is provisioned.
                    </p>
                    
                    <Link 
                      to="/"
                      className="text-gray-500 font-semibold hover:text-blue-600 transition-colors flex items-center gap-2"
                    >
                      Return to Architecture Overview
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
};

export default Waitlist;