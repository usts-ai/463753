import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiBell, FiMessageCircle, FiPlus } from 'react-icons/fi';

interface HeaderProps {
  onSearchChange?: (value: string) => void;
  onNotificationClick?: () => void;
  onMessageClick?: () => void;
  onCreateClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onSearchChange,
  onNotificationClick,
  onMessageClick,
  onCreateClick
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearchChange) onSearchChange(value);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 py-3 px-4 md:px-8 flex items-center justify-between ${
        scrolled ? 'bg-black bg-opacity-90 shadow-lg' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <motion.div 
        className="flex items-center"
        whileHover={{ scale: 1.05 }}
      >
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          TikAfrik
        </h1>
      </motion.div>
      
      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchValue}
            onChange={handleSearch}
            className="bg-gray-800 bg-opacity-50 text-white w-full py-2 px-4 pl-10 rounded-full border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <motion.button
          className="relative p-2 text-white rounded-full hover:bg-gray-800"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNotificationClick}
        >
          <FiBell size={22} />
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-xs flex items-center justify-center rounded-full">5</span>
        </motion.button>
        
        <motion.button
          className="p-2 text-white rounded-full hover:bg-gray-800"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onMessageClick}
        >
          <FiMessageCircle size={22} />
        </motion.button>
        
        <motion.button
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center px-3 py-2 rounded-full ml-2 font-medium"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onCreateClick}
        >
          <FiPlus className="mr-1" />
          <span className="hidden sm:inline">Créer</span>
        </motion.button>
        
        <motion.div 
          className="ml-2"
          whileHover={{ scale: 1.1 }}
        >
          <img
            src="https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?q=80&w=100&auto=format&fit=crop"
            alt="Avatar"
            className="w-8 h-8 rounded-full border-2 border-purple-500"
          />
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
