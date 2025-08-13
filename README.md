# CrossFit Courses Near You - Interactive Map

A React application that displays CrossFit courses with an interactive Mapbox map integration.

## Features

- **Interactive Mapbox Map**: Fully interactive map with zoom, pan, and geolocation
- **Course Pins**: Interactive course markers styled as CrossFit L1/L2 chip labels  
- **Course Popups**: Click any pin to see detailed course information
- **Geolocation**: Automatically detects user location (with permission)
- **Responsive Design**: Seamlessly integrates with existing CrossFit UI
- **Real Course Data**: Sample course data for Boulder and Denver area

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Mapbox Token Configuration
The application is pre-configured with a Mapbox token. The token is already set in the code:
```
pk.eyJ1IjoiY3Jvc3NmaXRtYXBzIiwiYSI6IkdUNkpPaEEifQ.4M2_W_3h0zY1lM6bjxdgZQ
```

If you need to use a different token, update the `MAPBOX_TOKEN` constant in `src/components/InteractiveMap.jsx`.

### 3. Run Development Server
```bash
npm run dev
```

The application will start at `http://localhost:3001` (or another port if 3001 is busy)

### 4. Debugging Steps
If the map isn't showing:

1. **Check React is working**: Visit `http://localhost:3001` - you should see a blue React component message
2. **Enable Mapbox Map**: In `src/App.jsx`, uncomment the `<InteractiveMap />` line and comment out `<MapFallback />`
3. **Check Browser Console**: Open Developer Tools → Console tab for any error messages
4. **Verify Token**: The token should be visible in the fallback component

## Map Features

### Interactive Elements
- **Zoom Controls**: Plus/minus buttons for zooming in/out
- **My Location**: GPS button to center map on user's location
- **Course Pins**: Clickable pins showing course locations
- **Course Popups**: Detailed course cards with registration buttons

### Default Behavior
- **Default Location**: Boulder, CO (40.0150, -105.2705)
- **Auto-location**: Requests user permission and centers on their location
- **Zoom Level**: Starts at zoom level 8, increases to 10+ for user location

### Course Data
The map displays sample CrossFit courses around Colorado:
- CrossFit Roots (Boulder)
- CrossFit LoHi (Denver)  
- CrossFit Mile High (Denver)
- CrossFit Fort Collins
- CrossFit Springs (Colorado Springs)

## Technical Details

### Key Technologies
- **React 18**: Modern hooks-based components
- **Mapbox GL JS**: High-performance WebGL map rendering
- **react-map-gl**: React wrapper for Mapbox GL JS
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast development build tool
- **Figma MCP Integration**: Dynamic typography token system

### Component Structure
- `InteractiveMap.jsx`: Main map component with pins and popups
- `App.jsx`: Main application layout with sidebar and navigation
- `CoursePin`: Individual course marker component
- `CoursePopup`: Course detail popup component
- `MapControls`: Zoom and location controls

### State Management
- **viewState**: Map center, zoom level, and viewport
- **selectedCourse**: Currently selected course pin
- **popupCourse**: Course to display in popup
- **isLocating**: Loading state for geolocation

## Image Assets

### Logo and Badge Integration
The application supports custom PNG images for branding:

- **CrossFit Logo**: Main navigation logo (`public/images/crossfit-logo.png`)
- **Course Badges**: Level 1, Level 2, and Kids badges (`public/images/l1-badge.png`, etc.)
- **Automatic Fallback**: Falls back to original designs if images are missing
- **Transparent Backgrounds**: PNG format with transparency recommended

### Image Requirements
- **Format**: PNG preferred for transparent backgrounds
- **Logo Size**: Any size (auto-scaled to 32px height)
- **Badge Size**: 32x32px or larger recommended
- **Placement**: All images go in `public/images/` directory

## Typography System

### Figma Token Integration
The application uses typography tokens fetched from the Figma MCP server:

- **PF DIN Text Comp Std**: Used for navigation headers and buttons
- **Inter**: Used for body text and overlines
- **Dynamic Updates**: Tokens can be refreshed from Figma without redeploying

### Font Loading
1. **PF DIN Font**: Place `PFDINTextCompStd-Medium.otf` in `public/fonts/`
2. **Automatic Fallback**: Falls back to Inter if PF DIN is unavailable
3. **Progressive Enhancement**: Styles apply immediately with fallback fonts

### Typography Tokens Used
- `Header/XS`: Navigation menu items (PF DIN, 16px, 500 weight)
- `Button/M`: Button text (PF DIN, 16px, 500 weight)
- `Body/L (Bold)`: Page titles (Inter, 20px, 400 weight)
- `Body/M (Bold)`: Section titles (Inter, 16px, 600 weight)
- `Body/SM`: Regular body text (Inter, 14px, 400 weight)
- `Overline/S`: Secondary navigation (Inter, 12px, 400 weight)

## Customization

### Adding More Courses
Edit the `courseData` array in `src/components/InteractiveMap.jsx`:

```javascript
const courseData = [
  {
    id: 1,
    name: "Your Gym Name",
    location: "City, State",
    date: "Month DD-DD", 
    price: "$X,XXX",
    language: "Language",
    distance: "X Miles Away",
    latitude: 00.0000,
    longitude: -000.0000,
    type: "L1" // or "L2"
  }
];
```

### Styling Course Pins
Modify the CrossFit badge styling in `tailwind.config.js` or the pin component CSS classes.

### Map Styling
Change the map style in `InteractiveMap.jsx`:
```javascript
mapStyle="mapbox://styles/mapbox/light-v11" // or other Mapbox styles
```

## Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **WebGL Support**: Required for Mapbox GL JS
- **Geolocation API**: Optional, gracefully degrades if not available

## Production Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
The Mapbox token is hardcoded in the application. For production deployment, the token is already configured:
```
pk.eyJ1IjoiY3Jvc3NmaXRtYXBzIiwiYSI6IkdUNkpPaEEifQ.4M2_W_3h0zY1lM6bjxdgZQ
```

## License

This project is for demonstration purposes. Make sure to comply with Mapbox terms of service for your usage. 