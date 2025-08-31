import React from 'react';
import { motion } from 'framer-motion';
import { FiDollarSign, FiTrendingUp, FiClock, FiCreditCard } from 'react-icons/fi';

interface EarningsSectionProps {
  totalEarnings: number;
  monthlyEarnings: number;
  pendingEarnings: number;
  earningsHistory: Array<{ month: string; amount: number }>;
  paymentMethods: string[];
}

const EarningsSection: React.FC<EarningsSectionProps> = ({
  totalEarnings,
  monthlyEarnings,
  pendingEarnings,
  earningsHistory,
  paymentMethods
}) => {
  // Find the highest monthly earning for chart scale
  const maxEarning = Math.max(...earningsHistory.map(item => item.amount));

  return (
    <div className="p-4 md:p-6">
      <motion.h2
        className="text-2xl font-bold text-white mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Vos gains
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <motion.div
          className="bg-gradient-to-br from-purple-800 to-purple-600 p-5 rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ scale: 1.03 }}
        >
          <div className="flex items-center mb-2">
            <div className="p-2 bg-purple-500 bg-opacity-30 rounded-full mr-3">
              <FiDollarSign size={20} className="text-white" />
            </div>
            <h3 className="text-gray-300 font-medium">Total des gains</h3>
          </div>
          <p className="text-3xl font-bold text-white">{totalEarnings} €</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-pink-800 to-pink-600 p-5 rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.03 }}
        >
          <div className="flex items-center mb-2">
            <div className="p-2 bg-pink-500 bg-opacity-30 rounded-full mr-3">
              <FiTrendingUp size={20} className="text-white" />
            </div>
            <h3 className="text-gray-300 font-medium">Ce mois-ci</h3>
          </div>
          <p className="text-3xl font-bold text-white">{monthlyEarnings} €</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-indigo-800 to-indigo-600 p-5 rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ scale: 1.03 }}
        >
          <div className="flex items-center mb-2">
            <div className="p-2 bg-indigo-500 bg-opacity-30 rounded-full mr-3">
              <FiClock size={20} className="text-white" />
            </div>
            <h3 className="text-gray-300 font-medium">En attente</h3>
          </div>
          <p className="text-3xl font-bold text-white">{pendingEarnings} €</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          className="lg:col-span-2 bg-gray-900 p-5 rounded-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-lg font-bold text-white mb-4">Évolution des gains</h3>
          
          <div className="h-60 flex items-end justify-between space-x-2">
            {earningsHistory.map((item, index) => (
              <motion.div
                key={item.month}
                className="flex flex-col items-center"
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                <div 
                  className="w-8 bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-md"
                  style={{ 
                    height: `${(item.amount / maxEarning) * 100}%`,
                    minHeight: '10px' 
                  }}
                ></div>
                <p className="text-xs text-gray-400 mt-2">{item.month}</p>
                <p className="text-xs font-semibold text-white">{item.amount}€</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="bg-gray-900 p-5 rounded-2xl"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Retrait des gains</h3>
            <FiCreditCard className="text-purple-400" />
          </div>

          <p className="text-gray-400 text-sm mb-4">
            Choisissez votre méthode de paiement préférée pour retirer vos gains
          </p>

          <div className="space-y-3 mb-4">
            {paymentMethods.map((method, index) => (
              <motion.button
                key={method}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-xl flex justify-between items-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
              >
                <span>{method}</span>
                <span className="text-xs bg-purple-900 px-2 py-1 rounded">Connecté</span>
              </motion.button>
            ))}
          </div>

          <motion.button
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-xl font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Retirer les gains
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default EarningsSection;
