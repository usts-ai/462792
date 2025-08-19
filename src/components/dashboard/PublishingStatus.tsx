import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle, FiClock, FiEye } from 'react-icons/fi';

const PublishingStatus: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ios' | 'android'>('ios');
  
  const publishingData = {
    ios: {
      status: 'review',
      lastUpdate: '19 Août 2025, 08:23',
      estimatedReview: '24-48 heures',
      progress: 65,
      messages: [
        { 
          type: 'info', 
          time: '19 Août, 08:23', 
          message: 'Soumission reçue - En attente de revue' 
        },
        { 
          type: 'warning', 
          time: '18 Août, 16:42', 
          message: 'Erreur de validation détectée. Problème avec les permissions de l\'appareil photo.' 
        },
        { 
          type: 'success', 
          time: '18 Août, 15:10', 
          message: 'Métadonnées validées. Captures d\'écran approuvées.' 
        }
      ],
      steps: [
        { id: 'prep', title: 'Préparation', status: 'completed' },
        { id: 'verify', title: 'Vérification', status: 'completed' },
        { id: 'submit', title: 'Soumission', status: 'completed' },
        { id: 'review', title: 'Revue', status: 'in-progress' },
        { id: 'publish', title: 'Publication', status: 'pending' }
      ]
    },
    android: {
      status: 'pending',
      lastUpdate: '18 Août 2025, 14:50',
      estimatedReview: '1-2 jours',
      progress: 40,
      messages: [
        { 
          type: 'info', 
          time: '18 Août, 14:50', 
          message: 'Processus de soumission en attente de validation interne.' 
        },
        { 
          type: 'success', 
          time: '17 Août, 11:20', 
          message: 'Bundle créé avec succès. Signature vérifiée.' 
        },
        { 
          type: 'warning', 
          time: '16 Août, 09:35', 
          message: 'Problème potentiel détecté avec les permissions d\'accès aux médias.' 
        }
      ],
      steps: [
        { id: 'prep', title: 'Préparation', status: 'completed' },
        { id: 'verify', title: 'Vérification', status: 'completed' },
        { id: 'submit', title: 'Soumission', status: 'in-progress' },
        { id: 'review', title: 'Revue', status: 'pending' },
        { id: 'publish', title: 'Publication', status: 'pending' }
      ]
    }
  };
  
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'review': return 'bg-amber-500';
      case 'published': return 'bg-green-500';
      case 'pending': return 'bg-blue-500';
      case 'rejected': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };
  
  const getStatusLabel = (status: string) => {
    switch(status) {
      case 'review': return 'En revue';
      case 'published': return 'Publié';
      case 'pending': return 'En attente';
      case 'rejected': return 'Rejeté';
      default: return 'Inconnu';
    }
  };
  
  const getMessageIcon = (type: string) => {
    switch(type) {
      case 'success': return <FiCheckCircle className="text-green-400" />;
      case 'warning': return <FiAlertCircle className="text-amber-400" />;
      case 'info': return <FiClock className="text-blue-400" />;
      default: return <FiClock className="text-gray-400" />;
    }
  };
  
  const getStepStatusClasses = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-amber-500 animate-pulse';
      default: return 'bg-gray-600';
    }
  };
  
  const activeData = publishingData[activeTab];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 h-full"
    >
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
        <span className="w-8 h-8 rounded-lg bg-blue-600 bg-opacity-20 flex items-center justify-center mr-3">
          <FiEye className="text-blue-400" />
        </span>
        Statut de publication
      </h2>
      
      {/* Platform Tabs */}
      <div className="flex space-x-1 mb-6 border-b border-gray-700">
        <button
          onClick={() => setActiveTab('ios')}
          className={`px-4 py-2 text-sm rounded-t-lg ${
            activeTab === 'ios' 
              ? 'bg-gray-700 text-white' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          iOS (App Store)
        </button>
        <button
          onClick={() => setActiveTab('android')}
          className={`px-4 py-2 text-sm rounded-t-lg ${
            activeTab === 'android' 
              ? 'bg-gray-700 text-white' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Android (Play Store)
        </button>
      </div>
      
      {/* Status Summary */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="flex items-center">
              <span className={`inline-block w-3 h-3 rounded-full mr-2 ${getStatusColor(activeData.status)}`}></span>
              <span className="text-white font-medium">{getStatusLabel(activeData.status)}</span>
            </div>
            <p className="text-sm text-gray-400 mt-1">Dernière mise à jour: {activeData.lastUpdate}</p>
          </div>
          <div className="bg-gray-900 px-3 py-2 rounded-lg">
            <p className="text-xs text-gray-400">Revue estimée</p>
            <p className="text-white font-medium">{activeData.estimatedReview}</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${activeData.progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full ${getStatusColor(activeData.status)}`}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-500">Soumission</span>
          <span className="text-xs text-gray-500">Publication</span>
        </div>
      </div>
      
      {/* Steps */}
      <div className="flex justify-between mb-6">
        {activeData.steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center">
            <div className={`w-4 h-4 rounded-full mb-1 ${getStepStatusClasses(step.status)}`}></div>
            <div className="w-full px-1">
              {index < activeData.steps.length - 1 && (
                <div className="h-[2px] bg-gray-700 w-full relative -top-3 -z-10"></div>
              )}
            </div>
            <span className="text-xs text-gray-400">{step.title}</span>
          </div>
        ))}
      </div>
      
      {/* Messages */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Journal d'activité</h3>
        <div className="space-y-3 overflow-y-auto max-h-[130px] pr-2">
          {activeData.messages.map((msg, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-start"
            >
              <div className="mt-1 mr-3">
                {getMessageIcon(msg.type)}
              </div>
              <div>
                <p className="text-sm text-white">{msg.message}</p>
                <p className="text-xs text-gray-500">{msg.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PublishingStatus;
