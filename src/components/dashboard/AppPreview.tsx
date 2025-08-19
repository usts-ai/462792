import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPhone, FiTablet, FiRefreshCw } from 'react-icons/fi';

const AppPreview: React.FC = () => {
  const [activeDevice, setActiveDevice] = useState<'mobile' | 'tablet'>('mobile');
  const [activeView, setActiveView] = useState<'ios' | 'android'>('ios');
  
  // Images from Unsplash - Tech/Development related
  const previewImages = {
    ios: {
      mobile: "https://images.unsplash.com/photo-1616348490351-5c5f157de8ee?q=80&w=400&auto=format&fit=crop",
      tablet: "https://images.unsplash.com/photo-1588200618450-3a5b1d3b9aa5?q=80&w=400&auto=format&fit=crop"
    },
    android: {
      mobile: "https://images.unsplash.com/photo-1598777142052-6e042de43d29?q=80&w=400&auto=format&fit=crop",
      tablet: "https://images.unsplash.com/photo-1513557228430-4147bffe5827?q=80&w=400&auto=format&fit=crop"
    }
  };

  const deviceVariants = {
    mobile: {
      height: "480px",
      width: "240px",
      borderRadius: "24px",
      transition: { duration: 0.5, ease: "easeInOut" as const }
    },
    tablet: {
      height: "400px",
      width: "300px",
      borderRadius: "16px",
      transition: { duration: 0.5, ease: "easeInOut" as const }
    }
  };

  const screenVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 h-full flex flex-col"
    >
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
        <span className="w-8 h-8 rounded-lg bg-cyan-600 bg-opacity-20 flex items-center justify-center mr-3">
          <FiPhone className="text-cyan-400" />
        </span>
        Aperçu de l'application
      </h2>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-6">
        {/* Device Toggle */}
        <div className="flex rounded-lg border border-gray-700 overflow-hidden">
          <button
            onClick={() => setActiveDevice('mobile')}
            className={`px-3 py-2 text-xs flex items-center ${
              activeDevice === 'mobile' 
                ? 'bg-gradient-to-r from-cyan-700 to-blue-700 text-white' 
                : 'bg-gray-800 text-gray-400'
            }`}
          >
            <FiPhone className="mr-1" /> Mobile
          </button>
          <button
            onClick={() => setActiveDevice('tablet')}
            className={`px-3 py-2 text-xs flex items-center ${
              activeDevice === 'tablet' 
                ? 'bg-gradient-to-r from-cyan-700 to-blue-700 text-white' 
                : 'bg-gray-800 text-gray-400'
            }`}
          >
            <FiTablet className="mr-1" /> Tablette
          </button>
        </div>
        
        {/* Platform Toggle */}
        <div className="flex rounded-lg border border-gray-700 overflow-hidden">
          <button
            onClick={() => setActiveView('ios')}
            className={`px-3 py-2 text-xs ${
              activeView === 'ios' 
                ? 'bg-gradient-to-r from-cyan-700 to-blue-700 text-white' 
                : 'bg-gray-800 text-gray-400'
            }`}
          >
            iOS
          </button>
          <button
            onClick={() => setActiveView('android')}
            className={`px-3 py-2 text-xs ${
              activeView === 'android' 
                ? 'bg-gradient-to-r from-cyan-700 to-blue-700 text-white' 
                : 'bg-gray-800 text-gray-400'
            }`}
          >
            Android
          </button>
        </div>

        {/* Refresh Button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 180 }}
          transition={{ duration: 0.5 }}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-400 hover:text-cyan-400"
        >
          <FiRefreshCw />
        </motion.button>
      </div>

      {/* Device Preview */}
      <div className="flex-grow flex justify-center items-center">
        <motion.div
          animate={activeDevice}
          variants={deviceVariants}
          className="relative bg-black overflow-hidden shadow-xl"
          style={{
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.9)"
          }}
        >
          {/* Status Bar */}
          <div className="absolute top-0 left-0 right-0 h-6 bg-black z-10 flex justify-between items-center px-4">
            <div className="text-white text-xs">9:41</div>
            <div className="flex space-x-1">
              <div className="w-3 h-3 rounded-full bg-white opacity-50"></div>
              <div className="w-3 h-3 rounded-full bg-white opacity-70"></div>
              <div className="w-3 h-3 rounded-full bg-white"></div>
            </div>
          </div>

          {/* Notch (for iOS) */}
          {activeView === 'ios' && (
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-5 bg-black rounded-b-xl z-20"></div>
          )}
          
          {/* Screen Content */}
          <div className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeView}-${activeDevice}`}
                variants={screenVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full h-full"
              >
                <img 
                  src={previewImages[activeView][activeDevice]} 
                  alt={`Aperçu ${activeView} sur ${activeDevice}`} 
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay with app UI elements */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white text-sm font-medium">Base44 App</h3>
                  <p className="text-gray-300 text-xs mt-1">Version 1.2.0</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Home Indicator (for iOS) */}
          {activeView === 'ios' && (
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-white rounded-full opacity-80"></div>
          )}
          
          {/* Navigation Buttons (for Android) */}
          {activeView === 'android' && (
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-black bg-opacity-50 flex justify-center items-center space-x-8">
              <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
              <div className="w-4 h-4 rounded-full border-2 border-white"></div>
              <div className="w-4 h-4 border-t-2 border-r-2 border-white transform -rotate-45"></div>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AppPreview;
