import React, { useState, useEffect, useCallback, useRef } from 'react';
import Map, { Marker, Popup } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Your Mapbox token
const MAPBOX_TOKEN = 'pk.eyJ1IjoiY3Jvc3NmaXRtYXBzIiwiYSI6IkdUNkpPaEEifQ.4M2_W_3h0zY1lM6bjxdgZQ';

const levelToBadgeSrc = {
  L1: '/images/l1-badge.png',
  L2: '/images/l2-badge.png',
  KIDS: '/images/kids-badge.png'
};

// Re-introduced clustering layers

const CoursePin = ({ course, onClick, isSelected, activeLevel, isFading }) => {
  const badge = activeLevel ? levelToBadgeSrc[activeLevel] : levelToBadgeSrc[course.level] || levelToBadgeSrc.L1;
  const levelLabel = activeLevel || course.level;
  const showText = levelLabel === 'L2';
  const dayLabel = course.days === 2 ? '2 Days' : '1 Day';
  return (
    <Marker
      longitude={course.longitude}
      latitude={course.latitude}
      anchor="bottom"
      onClick={(e) => {
        e.originalEvent.stopPropagation();
        onClick(course);
      }}
    >
      <div className={`relative cursor-pointer transition-all duration-300 ${isFading ? 'opacity-0' : 'opacity-100'} ${isSelected ? 'scale-110' : 'hover:scale-110'}`}>
        <div className={`bg-white rounded-2xl px-2 py-2 shadow-lg border border-gray-300 hover:shadow-xl flex items-center gap-1`}>
          <img src={badge} alt={`${levelLabel} badge`} className="w-[18px] h-[18px] object-contain" />
          {showText && (
            <span className="text-gray-900 text-sm font-semibold uppercase">{dayLabel}</span>
          )}
        </div>
      </div>
    </Marker>
  );
};

const CoursePopup = ({ course, onClose }) => {
  return (
    <Popup
      longitude={course.longitude}
      latitude={course.latitude}
      anchor="top"
      offset={12}
      onClose={onClose}
      closeButton={true}
      closeOnClick={false}
      className="course-popup"
    >
      <div className="p-4 min-w-[280px]">
        <div className="flex gap-3 mb-3">
          {/* Date Box */}
          <div className="w-16 h-16 bg-gradient-to-br from-crossfit-blue to-crossfit-blue-dark rounded-md flex flex-col items-center justify-center text-white text-xs">
            <div className="font-normal tracking-wider">{course.date.split(' ')[0]}</div>
            <div className="font-semibold">{course.date.split(' ')[1]}</div>
          </div>
          
          {/* Course Details */}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{course.location}</h3>
                          <div className="text-sm text-gray-600 mb-2">
              <div className="underline text-crossfit-blue">{course.name}</div>
              <div>
                {course.distance}
                <span className="text-gray-400"> • </span>
                {course.language}
                <span className="text-gray-400"> • </span>
                {course.price}
                {course.level !== 'KIDS' && (
                  <>
                    <span className="text-gray-400"> • </span>
                    <span>{course.level === 'L1' ? '2 Days In-Person' : (course.level === 'L2' && course.days === 1 ? '1 Day In-Person, Online Components' : '2 Days In-Person')}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <button className="w-full flex items-center justify-center gap-2 bg-crossfit-blue text-white px-4 py-2 rounded-lg hover:bg-crossfit-blue-dark transition-colors">
          <span className="font-semibold">Register Now</span>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"/>
          </svg>
        </button>
      </div>
    </Popup>
  );
};

const MapControls = ({ onZoomIn, onZoomOut, onLocateUser, isLocating }) => {
  return (
    <div className="absolute top-6 right-6 flex flex-col gap-2 z-10">
      <div className="bg-white rounded w-10 h-20 flex flex-col shadow-lg">
        <button onClick={onZoomIn} className="flex-1 flex items-center justify-center hover:bg-gray-50 transition-colors rounded-t">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/>
          </svg>
        </button>
        <div className="border-b border-gray-200"></div>
        <button onClick={onZoomOut} className="flex-1 flex items-center justify-center hover:bg-gray-50 transition-colors rounded-b">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z"/>
          </svg>
        </button>
      </div>
      
      <button onClick={onLocateUser} disabled={isLocating} className="bg-white rounded w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-lg disabled:opacity-50">
        {isLocating ? (
          <div className="w-4 h-4 border-2 border-crossfit-blue border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"/>
          </svg>
        )}
      </button>
    </div>
  );
};

const InteractiveMap = ({ activeLevel, courses, selectedCourseId, onSelectCourse, isFading }) => {
  const mapRef = useRef(null);
  const [viewState, setViewState] = useState({ longitude: -105.2705, latitude: 40.0150, zoom: 8 });
  const [popupCourse, setPopupCourse] = useState(null);

  // Center on selected course from parent (card click should recenter)
  useEffect(() => {
    if (!selectedCourseId || !courses?.length) return;
    const course = courses.find(c => c.id === selectedCourseId);
    if (!course) return;
    setPopupCourse(course);
    const map = mapRef.current?.getMap();
    if (map) {
      map.easeTo({ center: [course.longitude, course.latitude], zoom: Math.max(viewState.zoom, 11), duration: 300 });
    } else {
      setViewState(prev => ({ ...prev, longitude: course.longitude, latitude: course.latitude, zoom: Math.max(prev.zoom, 11) }));
    }
  }, [selectedCourseId, courses]);

  // Geolocation on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setViewState(prev => ({ ...prev, longitude: position.coords.longitude, latitude: position.coords.latitude, zoom: 10 }));
      });
    }
  }, []);

  const isLngLatInView = useCallback((lng, lat) => {
    const map = mapRef.current?.getMap();
    if (!map) return false;
    const bounds = map.getBounds();
    return bounds && bounds.contains([lng, lat]);
  }, []);

  const handlePinClick = useCallback((course) => {
    setPopupCourse(course);
    onSelectCourse?.(course.id);
    // Only recenter if outside current visible area
    const map = mapRef.current?.getMap();
    if (map && !isLngLatInView(course.longitude, course.latitude)) {
      map.easeTo({ center: [course.longitude, course.latitude], zoom: Math.max(viewState.zoom, 11), duration: 300 });
    }
  }, [onSelectCourse, isLngLatInView, viewState.zoom]);

  const handlePopupClose = useCallback(() => {
    setPopupCourse(null);
    onSelectCourse?.(null);
  }, [onSelectCourse]);

  const handleZoomIn = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (map) map.zoomIn();
  }, []);
  const handleZoomOut = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (map) map.zoomOut();
  }, []);

  const handleLocateUser = useCallback(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((position) => {
      setViewState(prev => ({ ...prev, longitude: position.coords.longitude, latitude: position.coords.latitude, zoom: 12 }));
    });
  }, []);

  return (
    <div className="flex-1 relative h-full">
      <Map
        ref={mapRef}
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/light-v11"
        mapboxAccessToken={MAPBOX_TOKEN}
        interactiveLayerIds={[]}
        onClick={() => handlePopupClose()}
      >
        {/* Always render individual pins with badge + day labels */}
        {(courses || []).map(course => (
          <CoursePin
            key={course.id}
            course={course}
            onClick={handlePinClick}
            isSelected={selectedCourseId === course.id}
            activeLevel={activeLevel}
            isFading={isFading}
          />
        ))}

        {popupCourse && (
          <CoursePopup course={popupCourse} onClose={handlePopupClose} />
        )}
      </Map>

      <MapControls onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} onLocateUser={handleLocateUser} isLocating={false} />
    </div>
  );
};

export default InteractiveMap; 