import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Utensils, CheckCircle, AlertCircle, ArrowLeft, Edit, X
} from 'lucide-react';

// Nigerian Wedding Food Categories
const mealCategories = [
  {
    id: 'swallows-soups',
    title: 'Swallows & Soups',
    emoji: '🍛',
    description: 'Traditional Nigerian staples with delicious soups',
    dishes: [
      { id: 'pounded-yam-egusi', label: 'Pounded Yam with Egusi Soup', emoji: '🍛' },
      { id: 'eba-efo-riro', label: 'Eba with Efo Riro', emoji: '🍲' },
      { id: 'fufu-okra', label: 'Fufu with Okra Soup', emoji: '🥘' },
      { id: 'amala-gbegiri', label: 'Amala with Gbegiri', emoji: '🍲' },
      { id: 'semo-edikang-ikong', label: 'Semo with Edikang Ikong', emoji: '🥗' },
      { id: 'wheat-banga', label: 'Wheat with Banga Soup', emoji: '🍲' }
    ]
  },
  {
    id: 'rice-dishes',
    title: 'Rice Dishes',
    emoji: '🍚',
    description: 'Wedding essential rice preparations',
    dishes: [
      { id: 'party-jollof', label: 'Party Jollof Rice', emoji: '🍚' },
      { id: 'fried-rice', label: 'Nigerian Fried Rice', emoji: '🍚' },
      { id: 'coconut-rice', label: 'Coconut Rice', emoji: '🥥' },
      { id: 'ofada-ayamase', label: 'Ofada Rice with Ayamase', emoji: '🌶️' },
      { id: 'native-jollof', label: 'Native Jollof Rice', emoji: '🍚' }
    ]
  },
  {
    id: 'meat-protein',
    title: 'Meat & Protein',
    emoji: '🍗',
    description: 'Delicious protein dishes',
    dishes: [
      { id: 'peppered-chicken', label: 'Peppered Chicken', emoji: '🍗' },
      { id: 'asun', label: 'Asun (Spicy Goat Meat)', emoji: '🐐' },
      { id: 'suya', label: 'Beef Suya', emoji: '🥩' },
      { id: 'gizdodo', label: 'Gizdodo (Gizzard & Plantain)', emoji: '🍌' },
      { id: 'grilled-fish', label: 'Grilled Fish', emoji: '🐟' },
      { id: 'peppered-snail', label: 'Peppered Snail', emoji: '🐌' }
    ]
  },
  {
    id: 'local-delicacies',
    title: 'Local Delicacies',
    emoji: '🥘',
    description: 'Signature Nigerian wedding foods',
    dishes: [
      { id: 'moi-moi', label: 'Moi Moi (Bean Pudding)', emoji: '🍲' },
      { id: 'boli-fish', label: 'Boli with Fish', emoji: '🍌' },
      { id: 'akara', label: 'Akara (Bean Cake)', emoji: '🧆' },
      { id: 'nkwobi', label: 'Nkwobi', emoji: '🥘' },
      { id: 'abacha', label: 'Abacha (African Salad)', emoji: '🥗' }
    ]
  },
  {
    id: 'small-chops',
    title: 'Small Chops & Appetizers',
    emoji: '🍢',
    description: 'Pre-wedding & cocktail favorites',
    dishes: [
      { id: 'puff-puff', label: 'Puff-Puff', emoji: '🍯' },
      { id: 'meat-pie', label: 'Meat Pie', emoji: '🥟' },
      { id: 'spring-rolls', label: 'Chicken Spring Rolls', emoji: '🥢' },
      { id: 'samosa', label: 'Samosa', emoji: '🔺' },
      { id: 'stick-meat', label: 'Stick Meat', emoji: '🍢' }
    ]
  },
  {
    id: 'continental',
    title: 'Continental Options',
    emoji: '🥗',
    description: 'Non-Nigerian dishes for international guests',
    dishes: [
      { id: 'grilled-chicken', label: 'Grilled Chicken with Vegetables', emoji: '🍗' },
      { id: 'pasta', label: 'Pasta Dish', emoji: '🍝' },
      { id: 'salad', label: 'Fresh Garden Salad', emoji: '🥗' },
      { id: 'sandwich', label: 'Club Sandwich', emoji: '🥪' },
      { id: 'vegetarian', label: 'Vegetarian Option', emoji: '🥦' }
    ]
  }
];

const MealSelector = ({ value, onChange, id = "meal-selector" }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isEditing, setIsEditing] = useState(!value);
  const [validationError, setValidationError] = useState(null);
  
  // Refs for scrolling and focus management
  const categoryRef = useRef(null);
  const dishesRef = useRef(null);
  
  // Determine current step for progress indicator
  const currentStep = !selectedCategory ? 1 : 2;
  const totalSteps = 2;

  // Auto-scroll when changing steps
  useEffect(() => {
    if (selectedCategory && dishesRef.current) {
      dishesRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedCategory]);
  
  // Handle category selection (first step)
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setValidationError(null);
  };
  
  // Handle dish selection (final step)
  const handleDishSelect = (dish) => {    
    // Prepare final data
    const finalData = {
      categoryId: selectedCategory.id,
      category: selectedCategory.title,
      dishId: dish.id,
      dish: dish.label,
      emoji: dish.emoji
    };
    
    onChange(finalData);
    resetSelections();
    setIsEditing(false);
    setValidationError(null);
  };
  
  // Reset all selection states
  const resetSelections = () => {
    setSelectedCategory(null);
    setValidationError(null);
  };
  
  const handleBack = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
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
    return mealCategories.find(category => category.id === categoryId);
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
      {mealCategories.map((category) => (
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
            {category.emoji}
          </span>
          <span className="font-medium text-neutral-800 dark:text-neutral-200">
            {category.title}
          </span>
        </motion.button>
      ))}
    </div>
  );
  
  // Render dish selection capsules in a flex layout
  const DishCapsules = () => (
    <div className="flex flex-wrap gap-2">
      {selectedCategory.dishes.map((dish) => (
        <motion.button
          key={dish.id}
          onClick={() => handleDishSelect(dish)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Select ${dish.label}`}
        >
          <span className="text-lg mr-1" aria-hidden="true">{dish.emoji}</span>
          <span className="font-medium text-neutral-800 dark:text-neutral-200">
            {dish.label}
          </span>
        </motion.button>
      ))}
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
              Change your meal preference
            </h3>
          )}
          
          {selectedCategory && (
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
          {/* Step 1: Select Food Category */}
          {!selectedCategory && (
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
              <h3 className="text-sm font-medium text-gray-600 dark:text-neutral-400 mb-2">
                Select a meal category
              </h3>
              
              <CategoryCapsules />
              
              {/* Error message for category step */}
              <AnimatePresence>
                {validationError && (
                  <ErrorMessage message={validationError} />
                )}
              </AnimatePresence>
            </motion.div>
          )}
          
          {/* Step 2: Select specific dish after category is chosen */}
          {selectedCategory && (
            <motion.div
              key="dishes"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-4"
              ref={dishesRef}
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
                    {selectedCategory.emoji}
                  </span>
                  {selectedCategory.title}
                </h3>
              </motion.div>
              
              <DishCapsules />
              
              {/* Error message for dish step */}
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
                {value.emoji}
              </span>
              <div id={`${id}-display-heading`}>
                <div className="font-medium text-neutral-800 dark:text-neutral-200">
                  {value.dish}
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
              aria-label="Change meal selection"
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

export default MealSelector;