import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiMessageCircle, FiShare2, FiDollarSign, FiBookmark } from 'react-icons/fi';
import { Video } from '../data/videos';

interface VideoFeedProps {
  videos: Video[];
}

const VideoFeed: React.FC<VideoFeedProps> = ({ videos }) => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [likedVideos, setLikedVideos] = useState<Record<string, boolean>>({});

  const handleSwipeUp = () => {
    if (currentVideoIndex < videos.length - 1) {
      setCurrentVideoIndex(prev => prev + 1);
    }
  };

  const handleSwipeDown = () => {
    if (currentVideoIndex > 0) {
      setCurrentVideoIndex(prev => prev - 1);
    }
  };

  const handleLike = (videoId: string) => {
    setLikedVideos(prev => ({
      ...prev,
      [videoId]: !prev[videoId]
    }));
  };

  const currentVideo = videos[currentVideoIndex];

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-black">
      <AnimatePresence>
        <motion.div
          key={currentVideo.id}
          className="relative h-full w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          onDragEnd={(_, info) => {
            if (info.offset.y < -100) {
              handleSwipeUp();
            } else if (info.offset.y > 100) {
              handleSwipeDown();
            }
          }}
        >
          <div 
            className="absolute inset-0 bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: `url(${currentVideo.videoUrl})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30" />
          </div>
          
          {/* Interface overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-4 pt-16">
            {/* Video Info */}
            <div className="mt-auto mb-16 ml-3">
              <h3 className="text-white font-bold text-lg">@{currentVideo.username}</h3>
              <p className="text-white text-sm mb-3">{currentVideo.description}</p>
              
              {currentVideo.isChallengeVideo && (
                <motion.div 
                  className="flex items-center bg-purple-500 bg-opacity-70 rounded-full px-3 py-1 w-fit mb-3"
                  whileHover={{ scale: 1.05 }}
                >
                  <FiDollarSign className="text-white mr-1" />
                  <p className="text-white text-xs">Défi {currentVideo.challengeName} • {currentVideo.challengePrize}€ à gagner</p>
                </motion.div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6">
              <motion.button 
                className="flex flex-col items-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleLike(currentVideo.id)}
              >
                <div className="bg-gray-900 bg-opacity-70 rounded-full p-3">
                  <FiHeart 
                    size={28} 
                    fill={likedVideos[currentVideo.id] ? '#ec4899' : 'none'} 
                    color={likedVideos[currentVideo.id] ? '#ec4899' : 'white'} 
                  />
                </div>
                <span className="text-white text-xs mt-1">{formatNumber(currentVideo.likes)}</span>
              </motion.button>
              
              <motion.button 
                className="flex flex-col items-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className="bg-gray-900 bg-opacity-70 rounded-full p-3">
                  <FiMessageCircle size={28} color="white" />
                </div>
                <span className="text-white text-xs mt-1">{formatNumber(currentVideo.comments)}</span>
              </motion.button>
              
              <motion.button 
                className="flex flex-col items-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className="bg-gray-900 bg-opacity-70 rounded-full p-3">
                  <FiShare2 size={28} color="white" />
                </div>
                <span className="text-white text-xs mt-1">{formatNumber(currentVideo.shares)}</span>
              </motion.button>
              
              <motion.button 
                className="flex flex-col items-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className="bg-gray-900 bg-opacity-70 rounded-full p-3">
                  <FiBookmark size={28} color="white" />
                </div>
                <span className="text-white text-xs mt-1">Sauver</span>
              </motion.button>
            </div>

            {/* User Profile */}
            <motion.div 
              className="absolute right-4 bottom-96 flex flex-col items-center"
              whileHover={{ scale: 1.1 }}
            >
              <div className="bg-gray-900 bg-opacity-70 rounded-full p-1 border-2 border-white">
                <img 
                  src={currentVideo.userAvatar} 
                  alt={currentVideo.username}
                  className="w-12 h-12 rounded-full" 
                />
              </div>
              <div className="bg-pink-500 rounded-full h-6 w-6 flex items-center justify-center text-white text-xs absolute -bottom-1 left-1/2 transform -translate-x-1/2">+</div>
            </motion.div>
            
            {/* Progress indicator */}
            <div className="absolute top-20 left-0 right-0 flex justify-center space-x-1 px-4">
              {videos.map((_, idx) => (
                <div 
                  key={idx}
                  className={`h-1 rounded-full ${idx === currentVideoIndex ? 'bg-white w-6' : 'bg-gray-500 w-4'}`}
                />
              ))}
            </div>
            
            {/* Swipe instructions */}
            <div className="absolute left-1/2 bottom-3 transform -translate-x-1/2 text-white text-xs opacity-50">
              Glissez vers le haut pour la prochaine vidéo
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default VideoFeed;
