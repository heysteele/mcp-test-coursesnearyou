# Fonts Directory

## PF DIN Text Comp Std Font

Please place the PF DIN Text Comp Std Medium font file here:

**Required file:** `PFDINTextCompStd-Medium.otf`

This font is used for:
- Navigation menu headers
- Button text
- Header elements

## Font Loading

The font is loaded dynamically by the `FontLoader` component. If the font file is not available, the application will fall back to Inter font.

## Supported Formats

- `.otf` (OpenType Font) - Primary
- `.woff2` (Web Open Font Format 2) - Alternative
- `.woff` (Web Open Font Format) - Alternative

Place any of these formats in this directory and update the font path in `src/components/FontLoader.jsx` if needed. 