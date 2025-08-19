import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiHelpCircle } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };
  
  const socialLinks = [
    { icon: <FiGithub />, href: "#", label: "GitHub" },
    { icon: <FiTwitter />, href: "#", label: "Twitter" },
    { icon: <FiLinkedin />, href: "#", label: "LinkedIn" },
    { icon: <FiMail />, href: "#", label: "Email" }
  ];
  
  const footerLinks = [
    { name: "À propos", href: "#" },
    { name: "Conditions", href: "#" },
    { name: "Confidentialité", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Support", href: "#" }
  ];

  return (
    <motion.footer 
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="bg-gray-900 border-t border-gray-800"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Logo and Description */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-cyan-500/20">
                <span className="font-bold text-white text-lg">B44</span>
              </div>
              <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                Base44
              </h2>
            </div>
            <p className="text-gray-400">
              Transformez vos idées en applications mobiles performantes et publiez-les sur les stores en toute simplicité.
            </p>
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  aria-label={link.label}
                  whileHover={{ scale: 1.2, color: "#40E0D0" }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-cyan-400 transition duration-300"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Column 2: Solutions */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-4 pb-2 border-b border-gray-800">Solutions</h3>
            <ul className="space-y-3">
              {["Développement iOS", "Développement Android", "Publication App Store", "Publication Play Store", "Certification"].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 3 }}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition duration-200">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Column 3: Ressources */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-4 pb-2 border-b border-gray-800">Ressources</h3>
            <ul className="space-y-3">
              {["Documentation", "Guide de démarrage", "API", "Tutoriels vidéo", "Webinaires"].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 3 }}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition duration-200">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Column 4: Aide et Support */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-white font-semibold text-lg mb-4 pb-2 border-b border-gray-800">Aide & Support</h3>
            <div className="bg-gray-800 rounded-lg p-4 shadow-lg">
              <FiHelpCircle className="text-cyan-400 mb-2 w-6 h-6" />
              <h4 className="text-white font-medium mb-2">Besoin d'aide ?</h4>
              <p className="text-gray-400 text-sm mb-3">
                Notre équipe de support est disponible 24/7 pour vous aider avec vos questions.
              </p>
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium px-4 py-2 rounded-md text-sm"
              >
                Contacter le support
              </motion.a>
            </div>
          </motion.div>
        </div>
        
        {/* Bottom Footer */}
        <motion.div 
          variants={itemVariants}
          className="pt-10 mt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © {currentYear} Base44. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                whileHover={{ color: "#40E0D0" }}
                className="text-gray-400 text-sm hover:text-cyan-400 transition duration-200"
              >
                {link.name}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
