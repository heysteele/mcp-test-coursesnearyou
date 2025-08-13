import { useState, useEffect, useCallback } from 'react';
import { applyTypographyStyles } from '../styles/typography';

// Mock function to fetch tokens from Figma MCP server
// In a real implementation, this would call the actual MCP server
const fetchFigmaTokens = async () => {
  try {
    // This would be replaced with actual MCP server call
    // For now, we'll return the static tokens we extracted
    return {
      "Header/XS": "Font(family: \"PF DIN Text Comp Std\", style: Medium, size: 16, weight: 500, lineHeight: 16)",
      "Button/M": "Font(family: \"PF DIN Text Comp Std\", style: Medium, size: 16, weight: 500, lineHeight: 16)",
      "Body/SM": "Font(family: \"Inter\", style: Regular, size: 14, weight: 400, lineHeight: 18)",
      "Body/M (Bold)": "Font(family: \"Inter\", style: Semi Bold, size: 16, weight: 600, lineHeight: 24)",
      "Body/L (Bold)": "Font(family: \"Inter\", style: Semi Bold, size: 20, weight: 400, lineHeight: 28)",
      "Overline/XS": "Font(family: \"Inter\", style: Semi Bold, size: 10, weight: 400, lineHeight: 12)",
      "Overline/S": "Font(family: \"Inter\", style: Semi Bold, size: 12, weight: 400, lineHeight: 16)",
      "Overline/M": "Font(family: \"Inter\", style: Semi Bold, size: 16, weight: 400, lineHeight: 20)"
    };
  } catch (error) {
    console.error('Failed to fetch Figma tokens:', error);
    return null;
  }
};

// Parse Figma font token string into CSS properties
const parseFigmaFontToken = (tokenString) => {
  try {
    // Extract font properties from Figma token string
    // Format: Font(family: "Font Name", style: Style, size: 16, weight: 500, lineHeight: 16)
    const familyMatch = tokenString.match(/family:\s*"([^"]+)"/);
    const sizeMatch = tokenString.match(/size:\s*(\d+)/);
    const weightMatch = tokenString.match(/weight:\s*(\d+)/);
    const lineHeightMatch = tokenString.match(/lineHeight:\s*(\d+)/);
    
    if (!familyMatch || !sizeMatch || !weightMatch || !lineHeightMatch) {
      throw new Error('Invalid token format');
    }
    
    return {
      fontFamily: familyMatch[1],
      fontSize: parseInt(sizeMatch[1]),
      fontWeight: parseInt(weightMatch[1]),
      lineHeight: parseInt(lineHeightMatch[1])
    };
  } catch (error) {
    console.error('Error parsing font token:', tokenString, error);
    return null;
  }
};

// Convert parsed token to CSS
const tokenToCSS = (token) => {
  if (!token) return {};
  
  return {
    fontFamily: token.fontFamily === "PF DIN Text Comp Std" 
      ? "'PF DIN Text Comp Std', 'Inter', sans-serif"
      : "'Inter', sans-serif",
    fontSize: `${token.fontSize}px`,
    fontWeight: token.fontWeight,
    lineHeight: `${token.lineHeight}px`,
    letterSpacing: getLetterSpacing(token.fontSize)
  };
};

// Letter spacing based on font size
const getLetterSpacing = (fontSize) => {
  if (fontSize >= 16) return '0.64px';
  if (fontSize >= 12) return '0.48px'; 
  return '0.32px';
};

export const useFigmaTokens = () => {
  const [tokens, setTokens] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTokens = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const rawTokens = await fetchFigmaTokens();
      if (!rawTokens) {
        throw new Error('Failed to fetch tokens');
      }
      
      // Parse and convert tokens to CSS
      const parsedTokens = {};
      Object.entries(rawTokens).forEach(([key, value]) => {
        const parsed = parseFigmaFontToken(value);
        if (parsed) {
          parsedTokens[key] = tokenToCSS(parsed);
        }
      });
      
      setTokens(parsedTokens);
      
      // Apply updated styles to the page
      applyTypographyStyles();
      
      console.log('Figma tokens updated:', parsedTokens);
    } catch (err) {
      setError(err.message);
      console.error('Error loading Figma tokens:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTokens();
  }, [loadTokens]);

  const getTokenStyle = useCallback((tokenName) => {
    return tokens[tokenName] || {};
  }, [tokens]);

  const refreshTokens = useCallback(() => {
    loadTokens();
  }, [loadTokens]);

  return {
    tokens,
    getTokenStyle,
    refreshTokens,
    loading,
    error
  };
}; 