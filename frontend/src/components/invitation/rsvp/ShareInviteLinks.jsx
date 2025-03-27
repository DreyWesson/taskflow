import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Copy, Share2, Link, 
  Mail, MessageCircle, Smartphone, 
  Facebook, Twitter, Clipboard, Check
} from 'lucide-react';

const ShareInviteLinks = ({ isOpen, onClose, guest }) => {
  const [activeTab, setActiveTab] = useState('copy'); // 'copy', 'direct', 'social'
  const [linkCopied, setLinkCopied] = useState(false);
  const [sharePlatform, setSharePlatform] = useState(null);
  
  // Generate invite link
  const generateInviteLink = () => {
    const baseUrl = window.location.origin;
    const guestId = Math.random().toString(36).substring(2, 15);
    const guestName = encodeURIComponent(guest?.name || 'Guest');
    return `${baseUrl}/rsvp?guest=${guestName}&id=${guestId}`;
  };
  
  const inviteLink = generateInviteLink();
  
  // Copy invite link to clipboard
  const copyInviteLink = () => {
    navigator.clipboard.writeText(inviteLink).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 3000);
    });
  };
  
  // Share to platform (this would be expanded in a production app)
  const shareToNativePlatform = () => {
    if (navigator.share) {
      navigator.share({
        title: `${guest?.name || 'Guest'}'s Wedding Invitation`,
        text: `You're invited to our wedding! Please RSVP using this link:`,
        url: inviteLink
      })
      .catch(error => console.log('Error sharing', error));
    }
  };
  
  // Simulate sharing to a specific platform
  const shareToSpecificPlatform = (platform) => {
    setSharePlatform(platform);
    
    // In a real app, you would implement actual sharing to these platforms
    // For example, using their respective APIs or deep links
    
    setTimeout(() => {
      setSharePlatform(null);
    }, 2000);
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl max-w-md w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900 px-6 py-4 text-white rounded-t-xl">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">
                  Share Invitation Link
                  {guest?.name && <span className="ml-1">for {guest.name}</span>}
                </h3>
                <motion.button
                  onClick={onClose}
                  className="text-white/80 hover:text-white"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>
            </div>
            
            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-neutral-700">
              <button 
                className={`flex-1 py-3 px-4 text-sm font-medium ${
                  activeTab === 'copy' 
                    ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400' 
                    : 'text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300'
                }`}
                onClick={() => setActiveTab('copy')}
              >
                Copy Link
              </button>
              <button 
                className={`flex-1 py-3 px-4 text-sm font-medium ${
                  activeTab === 'direct' 
                    ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400' 
                    : 'text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300'
                }`}
                onClick={() => setActiveTab('direct')}
              >
                Direct Share
              </button>
              <button 
                className={`flex-1 py-3 px-4 text-sm font-medium ${
                  activeTab === 'social' 
                    ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400' 
                    : 'text-gray-500 dark:text-neutral-400 hover:text-gray-700 dark:hover:text-neutral-300'
                }`}
                onClick={() => setActiveTab('social')}
              >
                Social Media
              </button>
            </div>
            
            {/* Content based on active tab */}
            <div className="p-6">
              {activeTab === 'copy' && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-neutral-400">
                    Copy this unique invitation link and share it with your guest through any platform.
                  </p>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-50 dark:bg-neutral-800 p-2 rounded-md border border-gray-200 dark:border-neutral-700 text-sm text-gray-700 dark:text-neutral-300 overflow-hidden whitespace-nowrap text-ellipsis">
                      {inviteLink}
                    </div>
                    <motion.button
                      onClick={copyInviteLink}
                      className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-md hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={linkCopied}
                    >
                      {linkCopied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                    </motion.button>
                  </div>
                  
                  <AnimatePresence>
                    {linkCopied && (
                      <motion.div 
                        className="text-center text-sm text-green-600 dark:text-green-500"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        Invitation link copied to clipboard!
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {navigator.share && (
                    <motion.button
                      onClick={shareToNativePlatform}
                      className="w-full mt-4 py-2 px-4 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 text-white rounded-md transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Share2 size={18} />
                      <span>Share using device options</span>
                    </motion.button>
                  )}
                </div>
              )}
              
              {activeTab === 'direct' && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-neutral-400">
                    Share the invitation link directly via these messaging platforms.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      onClick={() => shareToSpecificPlatform('email')}
                      className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Mail size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
                      <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Email</span>
                    </motion.button>
                    
                    <motion.button
                      onClick={() => shareToSpecificPlatform('whatsapp')}
                      className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <MessageCircle size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
                      <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">WhatsApp</span>
                    </motion.button>
                    
                    <motion.button
                      onClick={() => shareToSpecificPlatform('sms')}
                      className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Smartphone size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
                      <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">SMS</span>
                    </motion.button>
                    
                    <motion.button
                      onClick={copyInviteLink}
                      className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Clipboard size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
                      <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Copy</span>
                    </motion.button>
                  </div>
                </div>
              )}
              
              {activeTab === 'social' && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-neutral-400">
                    Share the invitation link on social media platforms.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      onClick={() => shareToSpecificPlatform('facebook')}
                      className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Facebook size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
                      <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Facebook</span>
                    </motion.button>
                    
                    <motion.button
                      onClick={() => shareToSpecificPlatform('twitter')}
                      className="flex flex-col items-center justify-center p-4 rounded-md bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Twitter size={24} className="text-gray-700 dark:text-neutral-300 mb-2" />
                      <span className="text-sm font-medium text-gray-700 dark:text-neutral-300">Twitter</span>
                    </motion.button>
                  </div>
                </div>
              )}
              
              <AnimatePresence>
                {sharePlatform && (
                  <motion.div 
                    className="mt-4 py-2 px-4 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-md text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    Opening {sharePlatform} to share invitation...
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 dark:bg-neutral-800 flex justify-end rounded-b-xl">
              <motion.button
                onClick={onClose}
                className="px-4 py-2 bg-white dark:bg-neutral-900 text-primary-700 dark:text-primary-400 border border-primary-200 dark:border-primary-700 rounded-md hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Done
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ShareInviteLinks;