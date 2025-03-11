const CustomStyles = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translate3d(-50%, 20px, 0); }
    to { opacity: 1; transform: translate3d(-50%, 0, 0); }
  }
  
  .animate-fadeIn {
    animation: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    will-change: transform, opacity;
  }
  
  /* Spring-like transition with hardware acceleration */
  .spring-transition {
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    transform: translate3d(0,0,0);
    will-change: transform, box-shadow;
  }

  /* Optimized gentle pulse animation */
  @keyframes gentle-pulse {
    0% { transform: scale3d(1, 1, 1); }
    50% { transform: scale3d(1.03, 1.03, 1); }
    100% { transform: scale3d(1, 1, 1); }
  }
  
  .gentle-pulse {
    animation: gentle-pulse 3s cubic-bezier(0.445, 0.05, 0.55, 0.95) infinite;
    will-change: transform;
  }
`;

export default CustomStyles;