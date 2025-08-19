import React from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiCalendar, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';

interface StatCardProps {
  title: string;
  value: string;
  icon: string;
  trend: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, color }) => {
  const isTrendPositive = trend.startsWith('+');
  
  const getIcon = () => {
    switch (icon) {
      case 'tasks':
        return <FiActivity className="w-6 h-6" />;
      case 'calendar':
        return <FiCalendar className="w-6 h-6" />;
      case 'check':
        return <FiCheckCircle className="w-6 h-6" />;
      case 'warning':
        return <FiAlertTriangle className="w-6 h-6" />;
      default:
        return <FiActivity className="w-6 h-6" />;
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 relative overflow-hidden`}
    >
      <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 bg-gradient-to-l ${color}" />
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg bg-gradient-to-br ${color}`}>
          {getIcon()}
        </div>
      </div>
      <div className="mt-4">
        <span className={`text-sm px-2 py-1 rounded ${
          isTrendPositive ? 'bg-green-900 bg-opacity-30 text-green-400' : 'bg-red-900 bg-opacity-30 text-red-400'
        }`}>
          {trend}
        </span>
        <span className="text-gray-400 text-xs ml-2">
          vs semaine précédente
        </span>
      </div>
    </motion.div>
  );
};

export default StatCard;
