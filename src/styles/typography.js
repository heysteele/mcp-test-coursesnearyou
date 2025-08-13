// Typography tokens from Figma MCP server
export const FIGMA_TYPOGRAPHY_TOKENS = {
  // Headers
  "Header/XS": {
    fontFamily: "PF DIN Text Comp Std",
    style: "Medium",
    size: 16,
    weight: 500,
    lineHeight: 16
  },
  
  // Buttons
  "Button/M": {
    fontFamily: "PF DIN Text Comp Std", 
    style: "Medium",
    size: 16,
    weight: 500,
    lineHeight: 16
  },
  
  // Body text
  "Body/SM": {
    fontFamily: "Inter",
    style: "Regular", 
    size: 14,
    weight: 400,
    lineHeight: 18
  },
  
  "Body/M (Bold)": {
    fontFamily: "Inter",
    style: "Semi Bold",
    size: 16, 
    weight: 600,
    lineHeight: 24
  },
  
  "Body/L (Bold)": {
    fontFamily: "Inter",
    style: "Semi Bold",
    size: 20,
    weight: 400, 
    lineHeight: 28
  },
  
  // Overlines
  "Overline/XS": {
    fontFamily: "Inter",
    style: "Semi Bold",
    size: 10,
    weight: 400,
    lineHeight: 12
  },
  
  "Overline/S": {
    fontFamily: "Inter", 
    style: "Semi Bold",
    size: 12,
    weight: 400,
    lineHeight: 16
  },
  
  "Overline/M": {
    fontFamily: "Inter",
    style: "Semi Bold", 
    size: 16,
    weight: 400,
    lineHeight: 20
  }
};

// Helper function to convert Figma tokens to CSS
export const getTypographyCSS = (tokenName) => {
  const token = FIGMA_TYPOGRAPHY_TOKENS[tokenName];
  if (!token) return {};
  
  return {
    fontFamily: token.fontFamily === "PF DIN Text Comp Std" 
      ? "'PF DIN Text Comp Std', 'Inter', sans-serif"
      : "'Inter', sans-serif",
    fontSize: `${token.size}px`,
    fontWeight: token.weight,
    lineHeight: `${token.lineHeight}px`,
    letterSpacing: getLetterSpacing(token.size)
  };
};

// Letter spacing based on font size (common design practice)
const getLetterSpacing = (fontSize) => {
  if (fontSize >= 16) return '0.64px';
  if (fontSize >= 12) return '0.48px'; 
  return '0.32px';
};

// Typography classes for Tailwind CSS
export const TYPOGRAPHY_CLASSES = {
  // Navigation headers
  'nav-primary': getTypographyCSS('Header/XS'),
  'nav-secondary': getTypographyCSS('Overline/S'),
  
  // Page headers
  'page-title': getTypographyCSS('Body/L (Bold)'),
  'section-title': getTypographyCSS('Body/M (Bold)'),
  
  // Body text
  'body-regular': getTypographyCSS('Body/SM'),
  'body-bold': getTypographyCSS('Body/M (Bold)'),
  
  // UI elements
  'button': getTypographyCSS('Button/M'),
  'overline': getTypographyCSS('Overline/XS')
};

// Function to apply typography styles dynamically
export const applyTypographyStyles = () => {
  // Create style element for custom typography
  const styleId = 'figma-typography-styles';
  let styleElement = document.getElementById(styleId);
  
  if (!styleElement) {
    styleElement = document.createElement('style');
    styleElement.id = styleId;
    document.head.appendChild(styleElement);
  }
  
  // Generate CSS from typography tokens
  const css = Object.entries(TYPOGRAPHY_CLASSES)
    .map(([className, styles]) => {
      const cssProps = Object.entries(styles)
        .map(([prop, value]) => {
          const cssProp = prop.replace(/([A-Z])/g, '-$1').toLowerCase();
          return `${cssProp}: ${value};`;
        })
        .join(' ');
      
      return `.figma-${className} { ${cssProps} }`;
    })
    .join('\n');
  
  styleElement.textContent = css;
};

// React hook to use typography tokens
export const useTypographyTokens = () => {
  const getTokenStyle = (tokenName) => {
    return getTypographyCSS(tokenName);
  };
  
  const getClassName = (tokenName) => {
    const classMap = {
      'Header/XS': 'figma-nav-primary',
      'Button/M': 'figma-button', 
      'Body/SM': 'figma-body-regular',
      'Body/M (Bold)': 'figma-body-bold',
      'Body/L (Bold)': 'figma-page-title',
      'Overline/XS': 'figma-overline',
      'Overline/S': 'figma-nav-secondary'
    };
    
    return classMap[tokenName] || '';
  };
  
  return { getTokenStyle, getClassName, applyTypographyStyles };
}; 