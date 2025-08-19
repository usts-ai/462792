import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

const DeploymentTimeline: React.FC = () => {
  const timelineData = [
    { 
      id: 1, 
      title: "Préparation du code source", 
      date: "12 Août 2025", 
      status: "completed",
      description: "Conversion de l'application Base44 en version native iOS/Android"
    },
    { 
      id: 2, 
      title: "Génération des certificats", 
      date: "15 Août 2025", 
      status: "completed",
      description: "Configuration des profils sur Apple Developer et Google Play Console"
    },
    { 
      id: 3, 
      title: "Tests de compatibilité", 
      date: "17 Août 2025", 
      status: "in-progress",
      description: "Vérification sur différents appareils et OS"
    },
    { 
      id: 4, 
      title: "Soumission App Store", 
      date: "21 Août 2025", 
      status: "pending",
      description: "Préparation et envoi pour revue sur l'App Store Connect"
    },
    { 
      id: 5, 
      title: "Soumission Play Store", 
      date: "22 Août 2025", 
      status: "pending",
      description: "Déploiement sur la Google Play Console"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <FiCheckCircle className="w-5 h-5 text-green-400" />;
      case 'in-progress':
        return <FiClock className="w-5 h-5 text-amber-400 animate-pulse" />;
      case 'pending':
        return <FiAlertCircle className="w-5 h-5 text-gray-400" />;
      default:
        return <FiClock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-500 bg-opacity-10';
      case 'in-progress':
        return 'border-amber-500 bg-amber-500 bg-opacity-10';
      case 'pending':
        return 'border-gray-600 bg-gray-700 bg-opacity-30';
      default:
        return 'border-gray-600';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 h-full"
    >
      <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
        <span className="w-8 h-8 rounded-lg bg-purple-600 bg-opacity-20 flex items-center justify-center mr-3">
          <FiClock className="text-purple-400" />
        </span>
        Timeline de déploiement
      </h2>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute top-0 bottom-0 left-5 w-[2px] bg-gray-700" />

        {/* Timeline Items */}
        <div className="space-y-6">
          {timelineData.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-start ml-2"
            >
              <motion.div 
                whileHover={{ scale: 1.2 }}
                className={`z-10 w-6 h-6 rounded-full flex items-center justify-center border-2 ${getStatusClass(item.status)}`}
              >
                {getStatusIcon(item.status)}
              </motion.div>
              <div className={`ml-6 p-4 rounded-lg ${getStatusClass(item.status)}`}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-medium text-white">{item.title}</h3>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default DeploymentTimeline;
