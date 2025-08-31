import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiClock, FiAward } from 'react-icons/fi';

interface ChallengeCardProps {
  id: string;
  name: string;
  description: string;
  prize: number;
  participants: number;
  endDate: string;
  sponsor: string;
  onClick?: () => void;
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({
  name,
  description,
  prize,
  participants,
  endDate,
  sponsor,
  onClick
}) => {
  // Format date
  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <motion.div
      className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl overflow-hidden shadow-lg"
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
    >
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <motion.h3 
              className="text-xl font-bold text-white mb-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              #{name}
            </motion.h3>
            <p className="text-gray-300 text-sm">{description}</p>
          </div>
          <div className="bg-purple-500 rounded-full p-3">
            <FiAward size={20} color="white" />
          </div>
        </div>
        
        <div className="mt-4 bg-black bg-opacity-30 p-3 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-300 text-sm flex items-center">
              <FiUsers className="mr-1" /> {participants.toLocaleString('fr-FR')} participants
            </span>
            <span className="text-gray-300 text-sm flex items-center">
              <FiClock className="mr-1" /> Fin: {formatDate(endDate)}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-xs">Sponsorisé par</p>
              <p className="text-white font-medium">{sponsor}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-xs">Prix</p>
              <p className="text-2xl font-bold text-white">{prize} €</p>
            </div>
          </div>
        </div>
        
        <motion.button
          className="mt-4 w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-full font-bold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Participer au défi
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ChallengeCard;
