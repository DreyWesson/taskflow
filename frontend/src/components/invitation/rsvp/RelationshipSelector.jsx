import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, Users, UserRound, Flower, Camera, 
  ArrowLeft, Edit, X, CheckCircle, AlertCircle
} from 'lucide-react';

// Fixed role relationships that are specifically tied to bride or groom
const fixedSideRelationships = {
  'maid-of-honor': 'bride',
  'best-man': 'groom',
  'bridesmaid': 'bride',
  'groomsman': 'groom',
  'flower-girl': 'bride',
  'ring-bearer': 'groom',
};

const relationshipCategories = [
  {
    id: 'immediate-family',
    title: 'Immediate Family',
    icon: <Heart size={16} />,
    description: 'Parents, siblings, and direct family',
    relationships: [
      { id: 'self', label: 'I am the Bride/Groom' },
      { id: 'parent', label: 'Parent' },
      { id: 'sibling', label: 'Sibling' },
      { id: 'child', label: 'Child' },
      { id: 'spouse', label: 'Spouse/Partner' }
    ]
  },
  {
    id: 'extended-family',
    title: 'Extended Family',
    icon: <Users size={16} />,
    description: 'Grandparents, aunts, uncles, and cousins',
    relationships: [
      { id: 'grandparent', label: 'Grandparent' },
      { id: 'aunt-uncle', label: 'Aunt/Uncle' },
      { id: 'cousin', label: 'Cousin' },
      { id: 'niece-nephew', label: 'Niece/Nephew' },
      { id: 'in-law', label: 'In-law' },
      { id: 'distant-relative', label: 'Distant Relative' }
    ]
  },
  {
    id: 'wedding-party',
    title: 'Wedding Party',
    icon: <Flower size={16} />,
    description: 'Members of the wedding party',
    relationships: [
      { id: 'maid-of-honor', label: 'Maid of Honor', fixedSide: 'bride' },
      { id: 'best-man', label: 'Best Man', fixedSide: 'groom' },
      { id: 'bridesmaid', label: 'Bridesmaid', fixedSide: 'bride' },
      { id: 'groomsman', label: 'Groomsman', fixedSide: 'groom' },
      { id: 'flower-girl', label: 'Flower Girl', fixedSide: 'bride' },
      { id: 'ring-bearer', label: 'Ring Bearer', fixedSide: 'groom' }
    ]
  },
  {
    id: 'close-friends',
    title: 'Friends & VIPs',
    icon: <UserRound size={16} />,
    description: 'Close friends, colleagues, and honored guests',
    relationships: [
      { id: 'friend', label: 'Friend' },
      { id: 'colleague', label: 'Colleague' },
      { id: 'mentor', label: 'Mentor' },
      { id: 'godparent', label: 'Godparent' },
      { id: 'family-friend', label: 'Family Friend' },
      { id: 'neighbor', label: 'Neighbor' },
      { id: 'religious-leader', label: 'Religious Leader' }
    ]
  },
  {
    id: 'vendors',
    title: 'Vendors & Staff',
    icon: <Camera size={16} />,
    description: 'Service providers and event staff',
    relationships: [
      { id: 'wedding-planner', label: 'Wedding Planner' },
      { id: 'photographer', label: 'Photographer' },
      { id: 'caterer', label: 'Caterer' },
      { id: 'dj-band', label: 'DJ/Band' },
      { id: 'makeup-artist', label: 'Makeup Artist' },
      { id: 'venue-staff', label: 'Venue Staff' }
    ]
  }
];

const RelationshipSelector = ({ value, onChange, id = "relationship-selector" }) => {
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedRelationship, setSelectedRelationship] = useState(null);
  const [isEditing, setIsEditing] = useState(!value);
  const [validationError, setValidationError] = useState(null);
  
  // Refs for scrolling and focus management
  const connectionRef = useRef(null);
  const categoryRef = useRef(null);
  const relationshipRef = useRef(null);
  
  // Determine current step for progress indicator
  const currentStep = !selectedConnection ? 1 : !selectedCategory ? 2 : 3;
  const totalSteps = 3;

  // Auto-scroll when changing steps
  useEffect(() => {
    if (selectedConnection && !selectedCategory && categoryRef.current) {
      categoryRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (selectedConnection && selectedCategory && relationshipRef.current) {
      relationshipRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedConnection, selectedCategory]);
  
  // Handle the first step - selecting which side (bride/groom/both)
  const handleConnectionSelect = (connection) => {
    setSelectedConnection(connection);
    setValidationError(null);
  };
  
  // Handle category selection (second step)
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setValidationError(null);
  };
  
  // Handle relationship selection (final step)
  const handleRelationshipSelect = (relationship) => {
    // If this is a relationship with a fixed side, check if it matches the selected connection
    if (relationship.fixedSide) {
      // If we already chose a connection that doesn't match the fixed relationship, don't allow it
      if (selectedConnection && relationship.fixedSide !== selectedConnection && selectedConnection !== 'both') {
        setValidationError(`This role is only available on the ${relationship.fixedSide === 'bride' ? 'bride' : 'groom'}'s side`);
        return;
      }
      
      const finalData = {
        categoryId: selectedCategory.id,
        category: selectedCategory.title,
        relationshipId: relationship.id,
        relationship: relationship.label,
        side: relationship.fixedSide
      };
      
      onChange(finalData);
      resetSelections();
      setIsEditing(false);
      setValidationError(null);
      return;
    }
    
    // For regular relationships, complete the selection
    const finalData = {
      categoryId: selectedCategory.id,
      category: selectedCategory.title,
      relationshipId: relationship.id,
      relationship: relationship.label,
      side: selectedConnection
    };
    
    onChange(finalData);
    resetSelections();
    setIsEditing(false);
    setValidationError(null);
  };
  
  // Reset all selection states
  const resetSelections = () => {
    setSelectedConnection(null);
    setSelectedCategory(null);
    setSelectedRelationship(null);
    setValidationError(null);
  };
  
  const handleBack = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
    } else if (selectedConnection) {
      setSelectedConnection(null);
    }
    setValidationError(null);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };
  
  const handleCancel = () => {
    resetSelections();
    setIsEditing(value ? false : true);
  };
  
  // Function to find category by ID
  const getCategoryById = (categoryId) => {
    return relationshipCategories.find(category => category.id === categoryId);
  };
  
  // Function to get relationship icon
  const getRelationshipIcon = (categoryId) => {
    const category = getCategoryById(categoryId);
    return category ? category.icon : <Heart size={16} />;
  };
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    },
    exit: { 
      opacity: 0,
      transition: { 
        staggerChildren: 0.03,
        staggerDirection: -1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: { 
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    },
    exit: { 
      y: -10, 
      opacity: 0,
      transition: { duration: 0.2 }
    }
  };
  
  // Progress indicator component
  const ProgressIndicator = () => (
    <div className="flex items-center justify-center mb-4 w-full">
      <div className="flex items-center w-full max-w-xs">
        {Array.from({ length: totalSteps }).map((_, index) => (
          <React.Fragment key={index}>
            {/* Step circle */}
            <div 
              className={`relative flex items-center justify-center w-6 h-6 rounded-full border-2 transition-colors ${
                index + 1 < currentStep
                  ? 'bg-primary-100 dark:bg-primary-900/50 border-primary-500 dark:border-primary-400'
                  : index + 1 === currentStep
                    ? 'bg-white dark:bg-neutral-800 border-primary-500 dark:border-primary-400'
                    : 'bg-white dark:bg-neutral-800 border-gray-300 dark:border-neutral-600'
              }`}
              aria-label={`Step ${index + 1} of ${totalSteps}`}
            >
              {index + 1 < currentStep ? (
                <CheckCircle size={14} className="text-primary-600 dark:text-primary-400" />
              ) : (
                <span className={`text-xs font-medium ${
                  index + 1 === currentStep
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-500 dark:text-neutral-400'
                }`}>
                  {index + 1}
                </span>
              )}
            </div>
            
            {/* Connector line */}
            {index < totalSteps - 1 && (
              <div className={`flex-1 h-0.5 ${
                index + 1 < currentStep
                  ? 'bg-primary-500 dark:bg-primary-400'
                  : 'bg-gray-300 dark:bg-neutral-600'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
  
  // Error message component
  const ErrorMessage = ({ message }) => (
    <motion.div
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      className="flex items-center text-red-500 mt-2 text-sm"
    >
      <AlertCircle size={14} className="mr-1 flex-shrink-0" />
      <span>{message}</span>
    </motion.div>
  );
  
  // Render category selection capsules in a flex layout
  const CategoryCapsules = () => (
    <div className="flex flex-wrap gap-2">
      {relationshipCategories.map((category) => (
        <motion.button
          key={category.id}
          onClick={() => handleCategorySelect(category)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Select ${category.title} category`}
        >
          <span className="flex items-center justify-center w-5 h-5 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full" aria-hidden="true">
            {category.icon}
          </span>
          <span className="font-medium text-neutral-800 dark:text-neutral-200">
            {category.title}
          </span>
        </motion.button>
      ))}
    </div>
  );
  
  // Render relationship selection capsules in a flex layout
  const RelationshipCapsules = () => (
    <div className="flex flex-wrap gap-2">
      {selectedCategory.relationships.map((relationship) => {
        // Skip options that have fixed sides that don't match our selected connection
        if (relationship.fixedSide && relationship.fixedSide !== selectedConnection && selectedConnection !== 'both') {
          return null;
        }
        
        return (
          <motion.button
            key={relationship.id}
            onClick={() => handleRelationshipSelect(relationship)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors ${
              relationship.fixedSide ? 
                relationship.fixedSide === 'bride' 
                  ? 'border-gray-300 dark:border-neutral-600' 
                  : 'border-gray-300 dark:border-neutral-600' 
                : ''
            }`}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Select ${relationship.label} relationship`}
          >
            <span className="font-medium text-neutral-800 dark:text-neutral-200">
              {relationship.label}
            </span>
            
            {relationship.fixedSide && (
              <span className="ml-1 text-xs px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-neutral-700 text-gray-700 dark:text-neutral-300" aria-label={`${relationship.fixedSide === 'bride' ? 'Bride' : 'Groom'} side role`}>
                {relationship.fixedSide === 'bride' ? 'Bride' : 'Groom'}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );

  // Render connection selection buttons (Bride/Groom/Both) with minimal styling
  const ConnectionButtons = () => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
      <motion.button
        onClick={() => handleConnectionSelect('bride')}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-md 
          ${selectedConnection === 'bride' 
            ? 'bg-gray-100 dark:bg-neutral-700 border-2 border-gray-300 dark:border-neutral-600' 
            : 'bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:border-gray-300 dark:hover:border-neutral-600 hover:bg-gray-50 dark:hover:bg-neutral-800/80'
          } transition-colors`}
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Connected to Bride"
        aria-pressed={selectedConnection === 'bride'}
      >
        <span className="text-lg" aria-hidden="true">👰</span>
        <span className="font-medium text-neutral-800 dark:text-neutral-200">Deborah (Bride)</span>
      </motion.button>
      
      <motion.button
        onClick={() => handleConnectionSelect('groom')}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-md 
          ${selectedConnection === 'groom' 
            ? 'bg-gray-100 dark:bg-neutral-700 border-2 border-gray-300 dark:border-neutral-600' 
            : 'bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:border-gray-300 dark:hover:border-neutral-600 hover:bg-gray-50 dark:hover:bg-neutral-800/80'
          } transition-colors`}
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Connected to Groom"
        aria-pressed={selectedConnection === 'groom'}
      >
        <span className="text-lg" aria-hidden="true">🤵</span>
        <span className="font-medium text-neutral-800 dark:text-neutral-200">Damilare (Groom)</span>
      </motion.button>
      
      <motion.button
        onClick={() => handleConnectionSelect('both')}
        className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md sm:col-span-1 
          ${selectedConnection === 'both' 
            ? 'bg-gray-100 dark:bg-neutral-700 border-2 border-gray-300 dark:border-neutral-600' 
            : 'bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 hover:border-gray-300 dark:hover:border-neutral-600 hover:bg-gray-50 dark:hover:bg-neutral-800/80'
          } transition-colors`}
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Connected to Both"
        aria-pressed={selectedConnection === 'both'}
      >
        <span className="font-medium text-neutral-800 dark:text-neutral-200">Both</span>
      </motion.button>
    </div>
  );

  // Show selectable UI when editing or no value is set
  if (isEditing) {
    return (
      <div 
        className="w-full" 
        role="region" 
        aria-labelledby={`${id}-heading`} 
        aria-live="polite"
      >
        <div className="flex justify-between items-center mb-4">
          {value && (
            <h3 id={`${id}-heading`} className="text-sm font-medium text-gray-600 dark:text-neutral-400">
              Change your relationship
            </h3>
          )}
          
          {(selectedConnection || selectedCategory) && (
            <button 
              onClick={handleCancel}
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
              aria-label="Cancel selection"
            >
              <X size={14} aria-hidden="true" />
              <span>Cancel</span>
            </button>
          )}
        </div>
        
        {/* Progress indicator */}
        {isEditing && <ProgressIndicator />}
        
        <AnimatePresence mode="wait">
          {/* Step 1: Select Connection (bride/groom/both) */}
          {!selectedConnection && (
            <motion.div
              key="connection"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-4"
              ref={connectionRef}
              tabIndex="-1"
            >
              <h3 className="text-sm font-medium text-gray-600 dark:text-neutral-400 mb-2">
                Who are you connected to?
              </h3>
              
              <ConnectionButtons />
              
              {/* Error message for connection step */}
              <AnimatePresence>
                {validationError && (
                  <ErrorMessage message={validationError} />
                )}
              </AnimatePresence>
            </motion.div>
          )}
          
          {/* Step 2: Select Category after connection is chosen */}
          {selectedConnection && !selectedCategory && (
            <motion.div
              key="categories"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-4"
              ref={categoryRef}
              tabIndex="-1"
            >
              <motion.button
                onClick={handleBack}
                className="flex items-center gap-1 text-primary-600 dark:text-primary-400 text-sm mb-3"
                variants={itemVariants}
                whileHover={{ x: -2 }}
                aria-label="Go back to connection selection"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Connection</span>
              </motion.button>
              
              <motion.div variants={itemVariants}>
                <h3 className="text-sm font-medium text-gray-600 dark:text-neutral-400 mb-3">
                  What is your relationship to the couple?
                </h3>
              </motion.div>
              
              <CategoryCapsules />
              
              {/* Error message for category step */}
              <AnimatePresence>
                {validationError && (
                  <ErrorMessage message={validationError} />
                )}
              </AnimatePresence>
            </motion.div>
          )}
          
          {/* Step 3: Select specific relationship after category is chosen */}
          {selectedConnection && selectedCategory && (
            <motion.div
              key="relationships"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-4"
              ref={relationshipRef}
              tabIndex="-1"
            >
              <motion.button
                onClick={handleBack}
                className="flex items-center gap-1 text-primary-600 dark:text-primary-400 text-sm mb-3"
                variants={itemVariants}
                whileHover={{ x: -2 }}
                aria-label="Go back to category selection"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Categories</span>
              </motion.button>
              
              <motion.div variants={itemVariants} className="mb-3">
                <h3 className="text-sm font-medium text-gray-600 dark:text-neutral-400 flex items-center gap-1.5 mb-2">
                  <span className="flex items-center justify-center w-4 h-4 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full" aria-hidden="true">
                    {selectedCategory.icon}
                  </span>
                  {selectedCategory.title}
                </h3>
              </motion.div>
              
              <RelationshipCapsules />
              
              {/* Error message for relationship step */}
              <AnimatePresence>
                {validationError && (
                  <ErrorMessage message={validationError} />
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
  
  // Show selected value with edit option
  return (
    <div className="w-full" role="region" aria-labelledby={`${id}-display-heading`}>
      {value && (
        <motion.div 
          className="p-3 bg-white dark:bg-neutral-800 rounded-lg border border-gray-200 dark:border-neutral-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 rounded-full" aria-hidden="true">
                {getRelationshipIcon(value.categoryId)}
              </span>
              <div id={`${id}-display-heading`}>
                <div className="flex flex-wrap items-center gap-1">
                  <span className="font-medium text-neutral-800 dark:text-neutral-200">
                    {value.relationship}
                  </span>
                  <span className="ml-1 text-xs px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-neutral-700 text-gray-700 dark:text-neutral-300">
                    {value.side === 'bride' ? 'Bride Side' : value.side === 'groom' ? 'Groom Side' : 'Both'}
                  </span>
                </div>
                <span className="text-xs text-gray-500 dark:text-neutral-400">
                  {value.category}
                </span>
              </div>
            </div>
            
            <motion.button
              onClick={handleEdit}
              className="flex items-center gap-1 py-1 px-2 text-xs font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 rounded hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Change relationship selection"
            >
              <Edit size={12} aria-hidden="true" />
              <span>Change</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default RelationshipSelector;