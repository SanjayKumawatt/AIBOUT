import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Terms = () => {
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
              <FileText className="w-8 h-8 text-[#2563EB]" />
              <h1 className="text-3xl md:text-4xl font-bold text-[#0A0F2C] tracking-tight">
                Terms of Use
              </h1>
            </div>
            {/* Thin gradient accent line under page title only */}
            <div className="h-1 w-24 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-full"></div>
          </motion.div>

          {/* Prose Content */}
          <div className="space-y-10">
            
            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">These Terms</h2>
              <p className="text-[#6B7280] leading-relaxed">
                These terms govern your use of aiboutai.in, operated by AIBOUT PRIVATE LIMITED. Please read them before using this website.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">About This Website</h2>
              <p className="text-[#6B7280] leading-relaxed">
                aiboutai.in is the website of a pre-launch AI technology company. The information on this website describes what AIBOUT PRIVATE LIMITED is building and intends to offer. Nothing on this website constitutes a final product offering, guarantee of service, or binding commercial commitment.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Use of This Website</h2>
              <p className="text-[#6B7280] leading-relaxed">
                This website is provided for informational purposes. You may browse, read, and contact us through the form provided. You may not copy, reproduce, or redistribute content from this website without written permission from AIBOUT PRIVATE LIMITED.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">No Warranties</h2>
              <p className="text-[#6B7280] leading-relaxed">
                This website and its content are provided as-is. AIBOUT PRIVATE LIMITED makes no warranties, express or implied, about the accuracy, completeness, or fitness for any purpose of the information presented here.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Pre-Launch Products</h2>
              <p className="text-[#6B7280] leading-relaxed">
                Content on this website describes systems and services that are currently in development. References to platform features, capabilities, or services describe intended future functionality — not live, operational systems.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Third-Party Links</h2>
              <p className="text-[#6B7280] leading-relaxed">
                If this website links to third-party sites, those sites are governed by their own terms. AIBOUT PRIVATE LIMITED is not responsible for the content or practices of external websites.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Intellectual Property</h2>
              <p className="text-[#6B7280] leading-relaxed">
                All content on aiboutai.in — including text, design, and structure — is the property of AIBOUT PRIVATE LIMITED unless otherwise stated. The name AIBOUT and the aiboutai.in domain are owned by AIBOUT PRIVATE LIMITED.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Limitation of Liability</h2>
              <p className="text-[#6B7280] leading-relaxed">
                To the extent permitted by law, AIBOUT PRIVATE LIMITED shall not be liable for any loss or damage arising from your use of this website or reliance on its content.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Changes to These Terms</h2>
              <p className="text-[#6B7280] leading-relaxed">
                These terms may be updated from time to time. The current version will always be available at aiboutai.in/terms. Continued use of this website after changes does not constitute acceptance — you are encouraged to review this page periodically.
              </p>
            </motion.section>

            <motion.section variants={itemVariants}>
              <h2 className="text-xl font-bold text-[#0A0F2C] mb-3">Governing Law</h2>
              <p className="text-[#6B7280] leading-relaxed">
                These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Satara, Maharashtra.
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

            {/* Privacy Notice Link */}
            <motion.section variants={itemVariants} className="pt-8 mt-8 border-t border-[#E5E7F0]/50">
              <p className="text-[#6B7280]">
                See also:{' '}
                <Link to="/privacy" className="text-blue-600 hover:text-[#7C3AED] transition-colors font-medium underline underline-offset-4 decoration-blue-600/30 hover:decoration-[#7C3AED]">
                  Privacy Notice
                </Link>
              </p>
            </motion.section>

          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Terms;