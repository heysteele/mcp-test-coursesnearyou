// Minimal client to fetch typography tokens from Figma MCP and apply globally
// Assumes there is an MCP endpoint available in the local environment
// You can replace fetch URL with your MCP proxy endpoint if different

const FIGMA_TOKENS_ENDPOINT = '/mcp/figma/getTypographyTokens';

function parseFontToken(token) {
  // token example: { family: 'PF DIN Comp Std', size: 16, weight: 500, lineHeight: 16, letterSpacing: 0.64 }
  if (!token) return null;
  return {
    family: token.family || 'PF DIN Comp Std',
    size: token.size || 16,
    weight: token.weight || 500,
    lineHeight: token.lineHeight || 16,
    letterSpacing: token.letterSpacing ?? 0.64,
  };
}

function applyHeaderVariables(h1, h2, h3, colors = {}) {
  const root = document.documentElement;
  if (h1) {
    root.style.setProperty('--header-font-family', `${h1.family}, 'PF DIN Text Comp Std', Inter, sans-serif`);
    root.style.setProperty('--h1-size', `${h1.size}px`);
    root.style.setProperty('--h1-line-height', `${h1.lineHeight}px`);
    root.style.setProperty('--h1-weight', `${h1.weight}`);
    root.style.setProperty('--h1-letter-spacing', `${h1.letterSpacing}px`);
  }
  if (h2) {
    root.style.setProperty('--h2-size', `${h2.size}px`);
    root.style.setProperty('--h2-line-height', `${h2.lineHeight}px`);
    root.style.setProperty('--h2-weight', `${h2.weight}`);
    root.style.setProperty('--h2-letter-spacing', `${h2.letterSpacing}px`);
  }
  if (h3) {
    root.style.setProperty('--h3-size', `${h3.size}px`);
    root.style.setProperty('--h3-line-height', `${h3.lineHeight}px`);
    root.style.setProperty('--h3-weight', `${h3.weight}`);
    root.style.setProperty('--h3-letter-spacing', `${h3.letterSpacing}px`);
  }
  if (colors.surfacePrimaryActive) {
    root.style.setProperty('--surface-primary-active', colors.surfacePrimaryActive);
  }
  if (colors.brandBlue) {
    root.style.setProperty('--brand-blue', colors.brandBlue);
  }
}

async function fetchTypographyTokens() {
  try {
    const res = await fetch(FIGMA_TOKENS_ENDPOINT, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    // Expecting shape: { headers: { h1: {...}, h2: {...}, h3: {...} }, colors: { surfacePrimaryActive: '#...', brandBlue: '#...' } }
    const h1 = parseFontToken(json?.headers?.h1);
    const h2 = parseFontToken(json?.headers?.h2);
    const h3 = parseFontToken(json?.headers?.h3);
    const colors = json?.colors || {};
    applyHeaderVariables(h1, h2, h3, colors);
  } catch (e) {
    // Soft fail; keep defaults
    // console.warn('Typography token fetch failed:', e);
  }
}

export function initFigmaTypographyPolling(intervalMs = 30000) {
  fetchTypographyTokens();
  const id = setInterval(fetchTypographyTokens, intervalMs);
  return () => clearInterval(id);
} 