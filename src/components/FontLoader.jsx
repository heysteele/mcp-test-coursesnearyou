import React, { useEffect } from 'react';
import { applyTypographyStyles } from '../styles/typography';

const FontLoader = ({ children }) => {
  useEffect(() => {
    // Load PF DIN Text Comp Std font
    const loadPFDINFont = async () => {
      try {
        // Check if font is already loaded
        if (document.fonts.check('16px "PF DIN Text Comp Std"')) {
          console.log('PF DIN Text Comp Std already loaded');
          applyTypographyStyles();
          return;
        }

        // Create font face for PF DIN Text Comp Std Medium
        const fontFace = new FontFace(
          'PF DIN Text Comp Std',
          'url("/fonts/PFDINTextCompStd-Medium.otf")',
          {
            weight: '500',
            style: 'normal',
            display: 'swap'
          }
        );

        // Load the font
        const loadedFont = await fontFace.load();
        document.fonts.add(loadedFont);
        
        console.log('PF DIN Text Comp Std loaded successfully');
        
        // Apply typography styles after font is loaded
        applyTypographyStyles();
      } catch (error) {
        console.warn('Failed to load PF DIN Text Comp Std font:', error);
        // Fallback to Inter font
        applyTypographyStyles();
      }
    };

    // Load Inter font from Google Fonts (backup)
    const loadInterFont = () => {
      const link = document.createElement('link');
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    };

    // Load fonts
    loadInterFont();
    loadPFDINFont();

    // Apply styles immediately with fallback fonts
    applyTypographyStyles();
  }, []);

  return <>{children}</>;
};

export default FontLoader; 