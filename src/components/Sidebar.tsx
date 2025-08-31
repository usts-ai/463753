import React from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiCompass, FiUsers, FiTrendingUp, FiDollarSign, FiAward } from 'react-icons/fi';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: <FiHome size={22} />, label: 'Accueil' },
    { id: 'discover', icon: <FiCompass size={22} />, label: 'Découvrir' },
    { id: 'following', icon: <FiUsers size={22} />, label: 'Abonnements' },
    { id: 'trending', icon: <FiTrendingUp size={22} />, label: 'Tendances' },
    { id: 'challenges', icon: <FiAward size={22} />, label: 'Défis' },
    { id: 'earnings', icon: <FiDollarSign size={22} />, label: 'Gains' },
  ];

  return (
    <motion.div 
      className="hidden md:flex flex-col bg-black bg-opacity-90 h-screen w-16 lg:w-56 fixed left-0 top-0 pt-20 border-r border-gray-800 z-40"
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="flex flex-col space-y-2 p-2">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center py-3 px-4 rounded-xl ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'text-gray-400 hover:bg-gray-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-3">{tab.icon}</span>
            <span className="hidden lg:block font-medium">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                className="absolute right-0 h-8 w-1 bg-white rounded-l-full"
                layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>
      
      <div className="mt-auto p-4">
        <div className="hidden lg:block">
          <div className="text-gray-400 text-xs mb-4">
            <p className="mb-2">© 2025 TikAfrik</p>
            <div className="flex flex-wrap gap-2">
              <a href="#" className="hover:text-white">Confidentialité</a>
              <span>·</span>
              <a href="#" className="hover:text-white">Conditions</a>
              <span>·</span>
              <a href="#" className="hover:text-white">Aide</a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
