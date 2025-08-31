import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import VideoFeed from '../components/VideoFeed';
import ChallengeCard from '../components/ChallengeCard';
import EarningsSection from '../components/EarningsSection';
import NotificationsPanel from '../components/NotificationsPanel';
import { videos, challenges, notifications, earnings } from '../data/videos';

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
      case 'discover':
      case 'following':
      case 'trending':
        return <VideoFeed videos={videos} />;
      case 'challenges':
        return (
          <div className="pt-20 pb-4 md:pl-16 lg:pl-56 bg-black min-h-screen">
            <div className="p-4 md:p-6">
              <motion.h2
                className="text-2xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                Défis Populaires
              </motion.h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {challenges.map(challenge => (
                  <ChallengeCard
                    key={challenge.id}
                    id={challenge.id}
                    name={challenge.name}
                    description={challenge.description}
                    prize={challenge.prize}
                    participants={challenge.participants}
                    endDate={challenge.endDate}
                    sponsor={challenge.sponsor}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      case 'earnings':
        return (
          <div className="pt-20 pb-4 md:pl-16 lg:pl-56 bg-black min-h-screen">
            <EarningsSection
              totalEarnings={earnings.total}
              monthlyEarnings={earnings.thisMonth}
              pendingEarnings={earnings.pending}
              earningsHistory={earnings.history}
              paymentMethods={earnings.paymentMethods}
            />
          </div>
        );
      default:
        return <VideoFeed videos={videos} />;
    }
  };

  return (
    <div className="bg-black text-white min-h-screen">
      <Header
        onNotificationClick={() => setShowNotifications(true)}
        onMessageClick={() => {}}
        onCreateClick={() => {}}
      />
      
      <Sidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
      
      {renderContent()}
      
      <NotificationsPanel
        isVisible={showNotifications}
        notifications={notifications}
        onClose={() => setShowNotifications(false)}
      />

      {/* Mobile Navigation Bar for smaller screens */}
      <motion.div 
        className="md:hidden fixed bottom-0 left-0 right-0 bg-black bg-opacity-90 border-t border-gray-800 p-2 z-40"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="flex justify-around">
          {[
            { id: 'home', icon: '🏠', label: 'Accueil' },
            { id: 'discover', icon: '🔍', label: 'Découvrir' },
            { id: 'trending', icon: '🔥', label: 'Tendances' },
            { id: 'challenges', icon: '🏆', label: 'Défis' },
            { id: 'earnings', icon: '💰', label: 'Gains' },
          ].map((item) => (
            <motion.button
              key={item.id}
              className={`flex flex-col items-center justify-center p-2 ${
                activeTab === item.id ? 'text-white' : 'text-gray-500'
              }`}
              onClick={() => handleTabChange(item.id)}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs mt-1">{item.label}</span>
              {activeTab === item.id && (
                <motion.div
                  className="absolute top-0 h-1 w-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                  layoutId="mobileActiveTab"
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;
