import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiBarChart2, FiSettings, FiBell, FiUser, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  const menuVariants = {
    closed: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
    open: { opacity: 1, scale: 1, transition: { duration: 0.2 } }
  };

  const navItems = [
    { name: 'Tableau de bord', icon: <FiHome className="mr-2" /> },
    { name: 'Analytiques', icon: <FiBarChart2 className="mr-2" /> },
    { name: 'Paramètres', icon: <FiSettings className="mr-2" /> }
  ];

  return (
    <motion.header 
      variants={headerVariants}
      initial="hidden"
      animate="visible"
      className={`sticky top-0 z-50 w-full ${
        isScrolled ? 'bg-gray-900 bg-opacity-90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      } transition-all duration-300`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <motion.div 
            whileHover={{ rotate: 10, scale: 1.05 }}
            className="w-10 h-10 bg-gradient-to-tr from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-cyan-500/20"
          >
            <span className="font-bold text-white text-lg">B44</span>
          </motion.div>
          <motion.h1 
            className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500"
            whileHover={{ scale: 1.05 }}
          >
            Base44
          </motion.h1>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item, index) => (
            <motion.a
              key={index}
              href="#"
              className="flex items-center text-gray-300 hover:text-cyan-400 transition duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.icon}
              {item.name}
            </motion.a>
          ))}
        </nav>
        
        {/* User Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <motion.div 
            className="relative" 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiBell className="text-gray-300 hover:text-cyan-400 w-6 h-6 cursor-pointer" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {notifications}
              </span>
            )}
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 p-[2px] cursor-pointer"
          >
            <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
              <FiUser className="text-white w-5 h-5" />
            </div>
          </motion.div>
        </div>
        
        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden flex items-center text-gray-300"
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <FiX className="w-6 h-6" />
          ) : (
            <FiMenu className="w-6 h-6" />
          )}
        </motion.button>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden bg-gray-800 shadow-xl"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col space-y-4">
                {navItems.map((item, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className="flex items-center text-gray-300 hover:text-cyan-400 transition duration-200 py-2"
                    whileHover={{ x: 5 }}
                  >
                    {item.icon}
                    {item.name}
                  </motion.a>
                ))}
                <div className="border-t border-gray-700 my-2"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 p-[2px] mr-3">
                      <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center overflow-hidden">
                        <FiUser className="text-white w-4 h-4" />
                      </div>
                    </div>
                    <span className="text-gray-300">Développeur</span>
                  </div>
                  <div className="relative">
                    <FiBell className="text-gray-300 hover:text-cyan-400 w-6 h-6 cursor-pointer" />
                    {notifications > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {notifications}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
