import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/dashboard/StatCard';
import DeploymentTimeline from '../components/dashboard/DeploymentTimeline';
import AppPreview from '../components/dashboard/AppPreview';
import PublishingStatus from '../components/dashboard/PublishingStatus';
import PlatformComparison from '../components/dashboard/PlatformComparison';
import DevConsoleInfo from '../components/dashboard/DevConsoleInfo';

const Dashboard: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 },
    },
  };

  useEffect(() => {
    document.title = "Base44 - Dashboard de Publication d'App";
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Dashboard Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 mb-4">
            Publication d'App Base44
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Suivez en temps réel l'état de publication de votre application sur iOS et Android. Gérez les certificats, suivez les retours et validez les étapes clés.
          </p>
        </motion.div>
        
        {/* Dashboard Stats Summary */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Tâches Complétées" 
              value="68%" 
              icon="tasks" 
              trend="+12%" 
              color="from-cyan-500 to-blue-600"
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Jours Restants" 
              value="14" 
              icon="calendar" 
              trend="-3" 
              color="from-purple-600 to-indigo-700"
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Tests Réussis" 
              value="92%" 
              icon="check" 
              trend="+5%" 
              color="from-emerald-500 to-teal-700"
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <StatCard 
              title="Problèmes" 
              value="3" 
              icon="warning" 
              trend="-2" 
              color="from-amber-500 to-orange-600"
            />
          </motion.div>
        </motion.div>

        {/* App Preview and Publishing Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <AppPreview />
          </motion.div>
          
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <PublishingStatus />
          </motion.div>
        </div>

        {/* Platform Comparison and Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <PlatformComparison />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <DeploymentTimeline />
          </motion.div>
        </div>

        {/* Developer Console Info */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <DevConsoleInfo />
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
