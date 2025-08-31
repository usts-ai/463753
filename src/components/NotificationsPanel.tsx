import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiHeart, FiMessageCircle, FiUserPlus, FiAward, FiDollarSign } from 'react-icons/fi';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'challenge' | 'earning';
  username: string;
  avatar: string;
  content: string;
  time: string;
}

interface NotificationsPanelProps {
  isVisible: boolean;
  notifications: Notification[];
  onClose: () => void;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({
  isVisible,
  notifications,
  onClose
}) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <FiHeart className="text-pink-500" size={18} />;
      case 'comment':
        return <FiMessageCircle className="text-blue-500" size={18} />;
      case 'follow':
        return <FiUserPlus className="text-green-500" size={18} />;
      case 'challenge':
        return <FiAward className="text-purple-500" size={18} />;
      case 'earning':
        return <FiDollarSign className="text-yellow-500" size={18} />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full md:w-96 h-full bg-gray-900 shadow-lg overflow-hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 flex justify-between items-center border-b border-gray-800">
              <h2 className="text-xl font-bold text-white">Notifications</h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-800"
              >
                <FiX color="white" size={20} />
              </motion.button>
            </div>
            
            <div className="overflow-y-auto h-full pb-24">
              {notifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  className="p-4 border-b border-gray-800 hover:bg-gray-800 cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ backgroundColor: 'rgba(75, 85, 99, 0.3)' }}
                >
                  <div className="flex items-center">
                    <div className="relative">
                      {notification.avatar ? (
                        <img
                          src={notification.avatar}
                          alt={notification.username}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                          <span className="text-white text-lg font-bold">
                            {notification.username.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <div className="absolute -bottom-1 -right-1 bg-gray-900 rounded-full p-1">
                        {getIcon(notification.type)}
                      </div>
                    </div>
                    
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between">
                        <p className="text-white font-medium">
                          <span className="font-bold">{notification.username}</span> {notification.content}
                        </p>
                        <span className="text-gray-400 text-xs whitespace-nowrap">{notification.time}</span>
                      </div>
                      
                      {notification.type === 'challenge' && (
                        <motion.button
                          className="mt-2 text-xs bg-purple-600 hover:bg-purple-700 text-white py-1 px-3 rounded-full"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Voir le défi
                        </motion.button>
                      )}
                      
                      {notification.type === 'earning' && (
                        <motion.button
                          className="mt-2 text-xs bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded-full"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Voir les détails
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotificationsPanel;
