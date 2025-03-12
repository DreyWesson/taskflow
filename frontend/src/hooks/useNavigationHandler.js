// import { useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';

// export const useNavigationHandler = (contentRef) => {
//   // Function to scroll to a specific section
//   const scrollToSection = useCallback((sectionId) => {
//     if (contentRef.current) {
//       const element = document.getElementById(sectionId);
//       if (element) {
//         const position = element.offsetTop - 100;
//         contentRef.current.scrollTo({
//           top: position,
//           behavior: "smooth",
//         });
//       }
//     }
//   }, [contentRef]);

//   // Handle opening attire options modal
//   const handleViewOptions = useCallback(() => {
//     const navigate = useNavigate();
//     console.log("Opening attire selection modal");
//     // Modal opening logic would go here
//     // onNavigate('/aso-ebi');
//     navigate('/aso-ebi');
//   }, []);

//   return {
//     scrollToSection,
//     handleViewOptions
//   };
// };

import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export const useNavigationHandler = (contentRef) => {
  const navigate = useNavigate();

  // Function to scroll to a specific section
  const scrollToSection = useCallback((sectionId) => {
    if (contentRef.current) {
      const element = document.getElementById(sectionId);
      if (element) {
        const position = element.offsetTop - 100;
        contentRef.current.scrollTo({
          top: position,
          behavior: "smooth",
        });
      }
    }
  }, [contentRef]);

  // Handle opening attire options modal
  const handleViewOptions = useCallback(() => {
    navigate('/attire');
  }, [navigate]);

  return {
    scrollToSection,
    handleViewOptions
  };
};