import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, ArrowRight, CheckCircle2, Send, Clock, Terminal } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission without browser alert
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call delay for premium feel
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Optional: reset form after a few seconds
      // setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  // Framer Motion Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans selection:bg-blue-500/30 pb-24">
      
      {/* 1. Page Header */}
      <section className="pt-40 pb-16 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[400px] bg-gradient-to-b from-purple-50/80 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 mb-8 shadow-sm">
              <Mail className="w-4 h-4 text-purple-600" />
              <span className="text-xs font-semibold text-gray-600 tracking-widest uppercase">
                Direct Line
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Start the conversation.
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
              Whether you are looking to explore early access, discuss architectural fit, or join the development waitlist, our founding team reads every message.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Contact Content & Form */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          
          {/* Left Column: Contact Info */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:col-span-5 flex flex-col gap-10"
          >
            {/* Info Cards */}
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-1">Email Us</h3>
                  <a href="mailto:founders@aiboutai.in" className="text-lg text-gray-600 hover:text-blue-600 transition-colors font-medium">
                    founders@aiboutai.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-1">Headquarters</h3>
                  <p className="text-lg text-gray-600 leading-relaxed font-medium">
                    At Jawanratwadi, Post Divashi,<br />
                    Divashi Khrud, Satara, Patan,<br />
                    Maharashtra, 415206
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
                  <Clock className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-1">Response Time</h3>
                  <p className="text-lg text-gray-600 font-medium">
                    Within one working day.
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Dynamic Form Area */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-gray-200 rounded-[2.5rem] p-8 md:p-12 shadow-[0_8px_40px_rgb(0,0,0,0.04)] relative overflow-hidden min-h-[500px] flex items-center justify-center">
              
              {/* Form & Success State Container */}
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  // The Form
                  <motion.form 
                    key="contact-form"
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
                          type="text" 
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Jane Doe"
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-900 placeholder-gray-400"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-semibold text-gray-700">Work Email</label>
                        <input 
                          type="email" 
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="jane@company.com"
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 transition-all font-medium text-gray-900 placeholder-gray-400"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-semibold text-gray-700">How can we align?</label>
                      <textarea 
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Tell us about your architectural needs or operational bottlenecks..."
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-900 placeholder-gray-400 resize-none"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full flex justify-center items-center gap-2 px-8 py-5 bg-gray-900 text-white text-lg font-bold rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-80 disabled:cursor-not-allowed mt-2"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Routing...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </span>
                      {/* Gradient hover sweep */}
                      {!isSubmitting && (
                        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
                      )}
                    </button>
                    
                    <p className="text-center text-xs text-gray-500 mt-2">
                      By submitting, you agree to our startup's privacy policy.
                    </p>
                  </motion.form>
                ) : (
                  // Success State UI
                  <motion.div 
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
                    className="flex flex-col items-center justify-center text-center w-full max-w-sm"
                  >
                    <div className="w-20 h-20 bg-green-50 border border-green-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">
                      Message Received
                    </h3>
                    <p className="text-gray-600 leading-relaxed font-medium mb-8">
                      Thank you for reaching out. A member of our founding team will review your inquiry and respond within one working day.
                    </p>
                    <button 
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', message: '' });
                      }}
                      className="text-blue-600 font-semibold hover:text-purple-600 transition-colors flex items-center gap-2"
                    >
                      Send another message
                      <ArrowRight className="w-4 h-4" />
                    </button>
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

export default Contact;