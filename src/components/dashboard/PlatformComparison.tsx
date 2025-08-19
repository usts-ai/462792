import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2 } from 'react-icons/fi';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartType } from 'chart.js';
import { Bar, getElementAtEvent } from 'react-chartjs-2';
import type { ChartProps } from 'react-chartjs-2';

// Enregistrer les composants Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const PlatformComparison: React.FC = () => {
  const chartRef = useRef<ChartJS>(null);
  
  const metrics = [
    { name: 'Temps de revue', ios: 48, android: 24, unit: 'heures' },
    { name: 'Délai de publication', ios: 72, android: 8, unit: 'heures' },
    { name: 'Complexité de soumission', ios: 85, android: 65, unit: '%' },
    { name: 'Coûts annuels', ios: 99, android: 25, unit: '€' },
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.7)',
        }
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          color: 'rgba(255, 255, 255, 0.7)',
          padding: 20,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'rgba(255, 255, 255, 0.9)',
        bodyColor: 'rgba(255, 255, 255, 0.9)',
        padding: 12,
        titleFont: {
          size: 14
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          label: function(context: any) {
            const metric = metrics[context.dataIndex];
            return `${context.dataset.label}: ${context.raw} ${metric.unit}`;
          }
        }
      }
    }
  };

  const chartData = {
    labels: metrics.map(m => m.name),
    datasets: [
      {
        label: 'iOS (App Store)',
        data: metrics.map(m => m.ios),
        backgroundColor: 'rgba(0, 122, 255, 0.8)',
        borderColor: 'rgba(0, 122, 255, 1)',
        borderWidth: 1,
      },
      {
        label: 'Android (Play Store)',
        data: metrics.map(m => m.android),
        backgroundColor: 'rgba(76, 217, 100, 0.8)',
        borderColor: 'rgba(76, 217, 100, 1)',
        borderWidth: 1,
      },
    ],
  };

  useEffect(() => {
    // Animation du graphique
    const chart = chartRef.current;
    
    if (chart) {
      chart.data.datasets.forEach((dataset, i) => {
        dataset.backgroundColor = i === 0 
          ? 'rgba(0, 122, 255, 0.8)' 
          : 'rgba(76, 217, 100, 0.8)';
      });
      chart.update();
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 h-full"
    >
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
        <span className="w-8 h-8 rounded-lg bg-indigo-600 bg-opacity-20 flex items-center justify-center mr-3">
          <FiBarChart2 className="text-indigo-400" />
        </span>
        Comparaison des plateformes
      </h2>

      <div className="h-[280px]">
        <Bar ref={chartRef} options={chartOptions} data={chartData} />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-gray-900 rounded-lg p-4">
          <h3 className="text-cyan-400 text-sm font-medium mb-1">App Store (iOS)</h3>
          <ul className="space-y-1 text-xs text-gray-400">
            <li>• Processus de revue plus strict</li>
            <li>• Critères de qualité plus élevés</li>
            <li>• Abonnement annuel obligatoire</li>
          </ul>
        </div>
        
        <div className="bg-gray-900 rounded-lg p-4">
          <h3 className="text-green-400 text-sm font-medium mb-1">Play Store (Android)</h3>
          <ul className="space-y-1 text-xs text-gray-400">
            <li>• Publication plus rapide</li>
            <li>• Moins de restrictions techniques</li>
            <li>• Paiement unique pour le compte</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default PlatformComparison;
