import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Privacy = () => {
  // Framer Motion Variants for staggered fade-up effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FF] py-32 px-6 md:px-12 font-sans selection:bg-[#2563EB]/20">
      <div className="max-w-3xl mx-auto">
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="bg-[#FFFFFF] border border-[#E5E7F0] shadow-sm rounded-2xl p-8 md:p-14 lg:p-16"
        >
          {/* Page Header */}
          <motion.div variants={itemVariants} className="mb-14">
            <div className="flex items-center gap-4 mb-6">
              <Shield className="w-8 h-8 text-[#2563EB]" />
              <h1 className="text-3xl md:text-4xl font-bold text-[#0A0F2C] tracking-tight">
                Privacy Notice
              </h1>
            </div>
            {/* Thin gradient accent line under page title only */}
            <div className="h-1 w-24 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full"></div>
          </motion.div>

          {/* Prose Content */}
          <div className="space-y-10">
            
            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">What This Notice Covers</h2>
              <p className="text-[#6B7280] leading-relaxed">
                This notice explains how AIBOUT PRIVATE LIMITED collects, uses, and handles information when you visit aiboutai.in or contact us through this website.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">What We Collect</h2>
              <p className="text-[#6B7280] leading-relaxed">
                We collect only what you provide directly — your name, email address, organisation name, and the message you send through our contact form. We do not collect payment information. We do not run tracking pixels or behavioral ad systems on this website.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Why We Collect It</h2>
              <p className="text-[#6B7280] leading-relaxed">
                The information you provide is used solely to respond to your enquiry. We do not use it for marketing without your explicit consent. We do not sell it. We do not share it with third parties except where required by law.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Cookies and Analytics</h2>
              <p className="text-[#6B7280] leading-relaxed">
                If this website uses analytics tools, only anonymised, aggregated data is collected. No personally identifiable information is tied to analytics. We will update this notice if our cookie practices change.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Data Storage</h2>
              <p className="text-[#6B7280] leading-relaxed">
                Information submitted through this website is stored securely. As a pre-launch company, we are committed to applying appropriate security measures across all systems before and after launch.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Your Rights</h2>
              <p className="text-[#6B7280] leading-relaxed">
                You may request to view, correct, or delete any personal data we hold about you. To exercise these rights, write to us at{' '}
                <a href="mailto:contact@aiboutai.in" className="text-blue-600 hover:text-[#7C3AED] transition-colors font-medium">
                  contact@aiboutai.in
                </a>{' '}
                or reach out via our{' '}
                <Link to="/contact" className="text-blue-600 hover:text-[#7C3AED] transition-colors font-medium underline underline-offset-4 decoration-blue-600/30 hover:decoration-[#7C3AED]">
                  contact page
                </Link>. We will respond within 30 days.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Children</h2>
              <p className="text-[#6B7280] leading-relaxed">
                This website is not directed at anyone under the age of 18. We do not knowingly collect information from minors.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Changes To This Notice</h2>
              <p className="text-[#6B7280] leading-relaxed">
                If we make material changes to this notice, we will update this page. Continued use of this website after changes does not constitute acceptance — you are encouraged to review this page periodically.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Governing Law</h2>
              <p className="text-[#6B7280] leading-relaxed">
                This notice is governed by the laws of India. Any disputes arising from this notice shall be subject to the jurisdiction of courts in Satara, Maharashtra.
              </p>
            </motion.section>

            <motion.section variants={itemVariants} className="pt-10 mt-10 border-t border-[#E5E7F0]">
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-4">Contact</h2>
              <address className="not-italic text-[#6B7280] leading-relaxed">
                <strong className="text-[#0A0F2C] font-semibold block mb-1">AIBOUT PRIVATE LIMITED</strong>
                At Jawanratwadi, Post Divashi, Divashi Khrud,<br />
                Satara, Patan, Maharashtra, 415206<br />
                <span className="block mt-4">
                  Email:{' '}
                  <a href="mailto:contact@aiboutai.in" className="text-blue-600 hover:text-[#7C3AED] transition-colors font-medium">
                    contact@aiboutai.in
                  </a>
                </span>
              </address>
            </motion.section>

          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Privacy;