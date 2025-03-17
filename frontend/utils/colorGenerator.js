const defaultColors = [
    '#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#f59e0b', '#06b6d4',
    '#ec4899', '#64748b', '#84cc16', '#6366f1', '#0ea5e9', '#14b8a6',
    '#a855f7', '#f43f5e', '#eab308', '#22d3ee'
  ];
  
  let usedColors = [...defaultColors];
  
  function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
  }
  
  function getLuminance(hex) {
    const rgb = hex.match(/.{1,2}/g).map(c => parseInt(c, 16) / 255);
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }
  
  function getContrast(color1, color2) {
    const lum1 = getLuminance(color1.slice(1));
    const lum2 = getLuminance(color2.slice(1));
    return Math.abs(lum1 - lum2);
  }
  
  function generateUniqueColor() {
    if (usedColors.length > 0) {
      return usedColors.shift();
    }
    let newColor;
    let attempts = 0;
    do {
      newColor = getRandomHexColor();
      attempts++;
      if (attempts > 100) break; // Prevent infinite loop
    } while (defaultColors.some(color => getContrast(newColor, color) < 0.3));
    return newColor;
  }
  
  // Example Usage
  console.log(generateUniqueColor());
  