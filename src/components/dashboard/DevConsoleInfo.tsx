import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiKey, FiShield, FiLock, FiFile, FiCopy, FiCheckCircle } from 'react-icons/fi';

const DevConsoleInfo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ios' | 'android'>('ios');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const consoleData = {
    ios: {
      accountDetails: {
        name: 'Base44 Developer',
        email: 'dev@base44.tech',
        type: 'Organisation',
        expiration: '15 Juin 2026'
      },
      certificates: [
        {
          id: 'APPL1234567890',
          name: 'Distribution Certificate',
          expiration: '15 Mai 2026',
          status: 'active'
        },
        {
          id: 'APPL9876543210',
          name: 'Development Certificate',
          expiration: '10 Janvier 2026',
          status: 'active'
        }
      ],
      provisioningProfiles: [
        {
          id: 'PP123456789',
          name: 'Base44 App Distribution',
          bundleId: 'tech.base44.app',
          expiration: '15 Mai 2026',
          status: 'active'
        }
      ]
    },
    android: {
      accountDetails: {
        name: 'Base44 Developer',
        email: 'dev@base44.tech',
        type: 'Standard',
        expiration: 'Permanent'
      },
      keystore: {
        alias: 'base44-release-key',
        validity: '25 ans',
        created: '20 Juillet 2023',
        algorithm: 'RSA 2048-bits'
      },
      appSigningKey: {
        fingerprint: 'SHA1: 5D:22:11:31:AA:BB:CC:DD:EE:FF:11:22:33:44:55:66:77:88:99:00',
        certificate: 'Google Play App Signing Certificate',
        status: 'active'
      }
    }
  };
  
  const handleCopyId = (id: string) => {
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };
  
  const activeData = consoleData[activeTab];
  
  const renderCopyButton = (id: string) => (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => handleCopyId(id)}
      className="text-gray-400 hover:text-cyan-400 focus:outline-none"
      aria-label="Copier l'ID"
    >
      {copiedId === id ? (
        <FiCheckCircle className="text-green-500" />
      ) : (
        <FiCopy />
      )}
    </motion.button>
  );

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800 rounded-xl shadow-lg border border-gray-700"
    >
      <div className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
          <span className="w-8 h-8 rounded-lg bg-emerald-600 bg-opacity-20 flex items-center justify-center mr-3">
            <FiKey className="text-emerald-400" />
          </span>
          Informations console développeur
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
            Apple Developer
          </button>
          <button
            onClick={() => setActiveTab('android')}
            className={`px-4 py-2 text-sm rounded-t-lg ${
              activeTab === 'android' 
                ? 'bg-gray-700 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Google Play Console
          </button>
        </div>
      </div>
      
      <div className="px-6 pb-6">
        {activeTab === 'ios' ? (
          <motion.div
            key="ios"
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Account Details */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <FiShield className="text-blue-400 mr-2" />
                <h3 className="text-white font-medium">Détails du compte</h3>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="text-gray-400">Nom:</div>
                <div className="text-white">{activeData.accountDetails.name}</div>
                <div className="text-gray-400">Email:</div>
                <div className="text-white">{activeData.accountDetails.email}</div>
                <div className="text-gray-400">Type:</div>
                <div className="text-white">{activeData.accountDetails.type}</div>
                <div className="text-gray-400">Expiration:</div>
                <div className="text-white">{activeData.accountDetails.expiration}</div>
              </div>
            </div>
            
            {/* Certificates */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <FiLock className="text-blue-400 mr-2" />
                <h3 className="text-white font-medium">Certificats</h3>
              </div>
              <div className="space-y-4">
                {activeData.certificates.map((cert, index) => (
                  <div key={index} className="border border-gray-800 rounded-md p-3">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-white">{cert.name}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        cert.status === 'active' ? 'bg-green-900 bg-opacity-30 text-green-400' : 'bg-red-900 bg-opacity-30 text-red-400'
                      }`}>
                        {cert.status === 'active' ? 'Actif' : 'Expiré'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400">ID: {cert.id}</span>
                      {renderCopyButton(cert.id)}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      Expiration: {cert.expiration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Provisioning Profiles */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <FiFile className="text-blue-400 mr-2" />
                <h3 className="text-white font-medium">Profils de provisionnement</h3>
              </div>
              <div className="space-y-4">
                {activeData.provisioningProfiles.map((profile, index) => (
                  <div key={index} className="border border-gray-800 rounded-md p-3">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-white">{profile.name}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        profile.status === 'active' ? 'bg-green-900 bg-opacity-30 text-green-400' : 'bg-red-900 bg-opacity-30 text-red-400'
                      }`}>
                        {profile.status === 'active' ? 'Actif' : 'Expiré'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 text-xs gap-y-2">
                      <span className="text-gray-400">Bundle ID:</span>
                      <span className="text-white">{profile.bundleId}</span>
                      <span className="text-gray-400">ID Profil:</span>
                      <div className="flex items-center">
                        <span className="text-white mr-2">{profile.id}</span>
                        {renderCopyButton(profile.id)}
                      </div>
                      <span className="text-gray-400">Expiration:</span>
                      <span className="text-white">{profile.expiration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="android"
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Account Details */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <FiShield className="text-green-400 mr-2" />
                <h3 className="text-white font-medium">Détails du compte</h3>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="text-gray-400">Nom:</div>
                <div className="text-white">{activeData.accountDetails.name}</div>
                <div className="text-gray-400">Email:</div>
                <div className="text-white">{activeData.accountDetails.email}</div>
                <div className="text-gray-400">Type:</div>
                <div className="text-white">{activeData.accountDetails.type}</div>
                <div className="text-gray-400">Expiration:</div>
                <div className="text-white">{activeData.accountDetails.expiration}</div>
              </div>
            </div>
            
            {/* Keystore Information */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <FiLock className="text-green-400 mr-2" />
                <h3 className="text-white font-medium">Information Keystore</h3>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="text-gray-400">Alias:</div>
                <div className="text-white">{activeData.keystore.alias}</div>
                <div className="text-gray-400">Validité:</div>
                <div className="text-white">{activeData.keystore.validity}</div>
                <div className="text-gray-400">Création:</div>
                <div className="text-white">{activeData.keystore.created}</div>
                <div className="text-gray-400">Algorithme:</div>
                <div className="text-white">{activeData.keystore.algorithm}</div>
              </div>
            </div>
            
            {/* App Signing Key */}
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <FiFile className="text-green-400 mr-2" />
                <h3 className="text-white font-medium">Clé de signature de l'application</h3>
              </div>
              <div className="border border-gray-800 rounded-md p-3">
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-white">{activeData.appSigningKey.certificate}</span>
                  <span className="text-xs px-2 py-1 rounded bg-green-900 bg-opacity-30 text-green-400">
                    Actif
                  </span>
                </div>
                <div className="text-xs text-gray-400 mb-2">
                  Empreinte digitale:
                </div>
                <div className="flex items-center bg-gray-800 p-2 rounded text-xs mb-2">
                  <span className="text-white font-mono break-all mr-2">
                    {activeData.appSigningKey.fingerprint}
                  </span>
                  {renderCopyButton(activeData.appSigningKey.fingerprint)}
                </div>
                <div className="text-xs text-gray-400">
                  <span className="text-amber-400">Note:</span> Ne partagez jamais cette empreinte. Elle est essentielle pour l'intégrité de votre application.
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default DevConsoleInfo;
