import React from 'react';
import InteractiveMap from './components/InteractiveMap';

const CourseCard = ({ course, isFirst, isHighlighted, onClick }) => (
  <>
    {!isFirst && <div className="border-b border-gray-200 mb-5"></div>}
    <div className={`flex gap-4 py-3 mb-5 transition-opacity duration-300 ${course._isFading ? 'opacity-0' : 'opacity-100'} ${isHighlighted ? 'ring-2 ring-[var(--brand-blue)] rounded-md' : ''}`} onClick={() => onClick?.(course)}>
      {/* Date Box */}
      <div className="w-[108px] h-[108px] bg-blue-600 rounded-md flex flex-col items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700"></div>
        <div className="relative z-10 text-center">
          <div className="text-lg font-normal tracking-widest">{course.date.split(' ')[0]}</div>
          <div className="text-2xl font-semibold">{course.date.split(' ')[1]}</div>
        </div>
      </div>
      
      {/* Details */}
      <div className="flex-1 flex flex-col gap-3">
        <div>
          <h3 className="course-card-title text-gray-900 mb-2">{course.location}</h3>
          <div className="text-sm text-gray-600">
            <span className="underline">{course.name}</span>
            <span className="text-gray-400"> • </span>
            <span>{course.distance}</span>
            <br />
            <span>{course.language} • {course.price}</span>
          </div>
        </div>
        <button className="flex items-center gap-2 text-blue-600 font-semibold">
          <span>Register Now</span>
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"/>
          </svg>
        </button>
      </div>
    </div>
  </>
);

function App() {
  const [activeLevel, setActiveLevel] = React.useState('L1');
  const [highlightedCourseId, setHighlightedCourseId] = React.useState(null);
  const allCourses = React.useMemo(() => ([
    // L1 two-day
    { id: 1, name: 'CrossFit Roots', location: 'Boulder, CO', date: 'FEB 8-9', price: '$1,500', language: 'English', distance: '4 Miles Away', level: 'L1', days: 2, latitude: 40.0150, longitude: -105.2705 },
    { id: 2, name: 'CrossFit LoHi', location: 'Denver, CO', date: 'FEB 18-19', price: '$1,500', language: 'English', distance: '14 Miles Away', level: 'L1', days: 2, latitude: 39.7392, longitude: -104.9903 },
    // L2 mix (1-day and 2-day) across CO
    { id: 3, name: 'CF Mile High', location: 'Denver, CO', date: 'MAR 15-16', price: '$1,500', language: 'English', distance: '16 Miles Away', level: 'L2', days: 2, latitude: 39.7500, longitude: -105.0000 },
    { id: 4, name: 'CF Fort Collins', location: 'Fort Collins, CO', date: 'MAR 22', price: '$1,200', language: 'English', distance: '35 Miles Away', level: 'L2', days: 1, latitude: 40.5853, longitude: -105.0844 },
    { id: 6, name: 'CF Aurora', location: 'Aurora, CO', date: 'APR 3-4', price: '$1,500', language: 'English', distance: '22 Miles Away', level: 'L2', days: 2, latitude: 39.7294, longitude: -104.8319 },
    { id: 7, name: 'CF Lakewood', location: 'Lakewood, CO', date: 'APR 12', price: '$1,200', language: 'English', distance: '18 Miles Away', level: 'L2', days: 1, latitude: 39.7047, longitude: -105.0814 },
    { id: 8, name: 'CF Longmont', location: 'Longmont, CO', date: 'APR 19-20', price: '$1,500', language: 'English', distance: '25 Miles Away', level: 'L2', days: 2, latitude: 40.1672, longitude: -105.1019 },
    { id: 9, name: 'CF Golden', location: 'Golden, CO', date: 'MAY 2', price: '$1,200', language: 'English', distance: '19 Miles Away', level: 'L2', days: 1, latitude: 39.7555, longitude: -105.2211 },
    { id: 10, name: 'CF Westminster', location: 'Westminster, CO', date: 'MAY 9-10', price: '$1,500', language: 'English', distance: '17 Miles Away', level: 'L2', days: 2, latitude: 39.8367, longitude: -105.0372 },
    { id: 11, name: 'CF Thornton', location: 'Thornton, CO', date: 'MAY 18', price: '$1,200', language: 'English', distance: '21 Miles Away', level: 'L2', days: 1, latitude: 39.8680, longitude: -104.9719 },
    { id: 12, name: 'CF Littleton', location: 'Littleton, CO', date: 'MAY 25', price: '$1,200', language: 'English', distance: '23 Miles Away', level: 'L2', days: 1, latitude: 39.6133, longitude: -105.0166 },
    { id: 13, name: 'CF Arvada', location: 'Arvada, CO', date: 'JUN 1-2', price: '$1,500', language: 'English', distance: '20 Miles Away', level: 'L2', days: 2, latitude: 39.8028, longitude: -105.0875 },
    // Kids
    { id: 5, name: 'CF Kids North', location: 'Broomfield, CO', date: 'APR 5', price: '$800', language: 'English', distance: '20 Miles Away', level: 'KIDS', days: 1, latitude: 39.9205, longitude: -105.0867 },
  ]), []);

  const [courses, setCourses] = React.useState(allCourses);

  React.useEffect(() => {
    setCourses(prev => prev.map(c => ({ ...c, _isFading: true })));
    const t = setTimeout(() => {
      const filtered = allCourses.filter(c => {
        if (activeLevel === 'L1') return c.level === 'L1' && c.days === 2;
        if (activeLevel === 'L2') return c.level === 'L2';
        if (activeLevel === 'KIDS') return c.level === 'KIDS';
        return true;
      }).map(c => ({ ...c, _isFading: false }));
      setCourses(filtered);
      setHighlightedCourseId(null);
    }, 200);
    return () => clearTimeout(t);
  }, [activeLevel, allCourses]);

  const handleCardClick = (course) => {
    setHighlightedCourseId(course.id);
  };

  return (
    <div className="bg-white font-inter">
      {/* Navigation Header */}
      <header className="bg-black">
        {/* Secondary Navigation */}
        <div className="bg-black border-b border-gray-700">
          <div className="max-w-full px-8 py-3">
            <div className="flex justify-end">
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Open a CrossFit Gym</span>
            </div>
          </div>
        </div>
        
        {/* Main Navigation */}
        <div className="flex h-[76px]">
          {/* Logo */}
          <div className="bg-black border-r border-gray-700 px-8 flex items-center">
            <img src="/images/crossfit-logo.png" alt="CrossFit" className="h-8 w-auto object-contain" />
          </div>
          
          {/* Navigation Items */}
          <div className="bg-black flex-1 flex items-center justify-between px-8">
            <nav className="flex items-center h-full gap-8">
              <div className="nav-item gap-2 text-white font-din uppercase tracking-wider text-sm">
                <span>Getting Started</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </div>
              <div className="nav-item gap-2 text-white font-din uppercase tracking-wider text-sm border-b-2 border-blue-500">
                <span>Courses</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </div>
              <div className="nav-item gap-2 text-white font-din uppercase tracking-wider text-sm">
                <span>Workouts</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </div>
              <div className="nav-item text-white font-din uppercase tracking-wider text-sm">Media</div>
              <div className="nav-item gap-2 text-white font-din uppercase tracking-wider text-sm">
                <span>Games</span>
              </div>
              <div className="nav-item gap-2">
                <div className="bg-black border border-blue-600 rounded-lg px-2 py-0.5">
                  <span className="text-gray-300 text-xs font-semibold uppercase tracking-wider">new</span>
                </div>
                <span className="text-white font-din uppercase tracking-wider text-sm">Shop</span>
              </div>
            </nav>
            
            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 text-white bg-black rounded-full px-4 py-3">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"/>
                </svg>
                <span className="font-din uppercase tracking-wider text-sm">Find a Gym</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </button>
              <div className="bg-gray-800 rounded-full p-2">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                </svg>
              </div>
              <div className="border border-white rounded-full px-6 py-2">
                <span className="text-white font-din uppercase tracking-wider text-sm">Login</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-screen">
        {/* Left Sidebar */}
        <div className="w-[424px] min-w-[375px] max-w-[580px] flex flex-col">
          {/* Course Selection Tabs */}
          <div className="bg-white border-b border-gray-300">
            <div className="flex h-[72px]">
              {/* Active Tab - Level 1 */}
              <button onClick={() => setActiveLevel('L1')} className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-3 border-b-2 ${activeLevel === 'L1' ? 'bg-[var(--surface-primary-active)] border-[var(--brand-blue)]' : 'bg-white opacity-80 border-transparent'}`}>
                <img src="/images/l1-badge.png" alt="Level 1 Badge" className="w-8 h-8 object-contain" />
                <span className="text-gray-900 text-sm font-bold">Level 1</span>
              </button>
              {/* Inactive Tab - Level 2 */}
              <button onClick={() => setActiveLevel('L2')} className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-3 border-b-2 ${activeLevel === 'L2' ? 'bg-[var(--surface-primary-active)] border-[var(--brand-blue)]' : 'bg-white opacity-80 border-transparent'}`}>
                <img src="/images/l2-badge.png" alt="Level 2 Badge" className="w-8 h-8 object-contain" />
                <span className="text-gray-900 text-sm">Level 2</span>
              </button>
              {/* Inactive Tab - Kids */}
              <button onClick={() => setActiveLevel('KIDS')} className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-3 border-b-2 ${activeLevel === 'KIDS' ? 'bg-[var(--surface-primary-active)] border-[var(--brand-blue)]' : 'bg-white opacity-80 border-transparent'}`}>
                <img src="/images/kids-badge.png" alt="Kids Badge" className="w-8 h-8 object-contain" />
                <span className="text-gray-900 text-sm">Kids</span>
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-white p-4 shadow-lg rounded-bl-3xl rounded-br-3xl">
            <div className="flex gap-4">
              {/* In Person Filter */}
              <div className="flex-1">
                <div className="bg-gray-100 rounded-3xl px-4 py-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM14 15a4 4 0 0 0-8 0v3h8v-3z"/>
                  </svg>
                  <span className="text-gray-900 text-sm flex-1">In Person</span>
                  <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414z"/>
                  </svg>
                </div>
              </div>
              {/* Location Filter */}
              <div className="flex-1">
                <div className="bg-gray-100 rounded-3xl px-4 py-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.05 4.05a7 7 0 1 1 9.9 9.9L10 18.9l-4.95-4.95a7 7 0 0 1 0-9.9zM10 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
                  </svg>
                  <span className="text-gray-900 text-sm flex-1">Boulder, CO</span>
                  <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Sort Bar */}
          <div className="px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1zM3 10a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1zM3 16a1 1 0 0 1 1-1h4a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1z"/>
              </svg>
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Sort by:</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-900 text-xs font-semibold uppercase tracking-wider">Distance away</span>
              <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414z"/>
              </svg>
            </div>
          </div>

          {/* Course Cards */}
          <div className="flex-1 overflow-y-auto px-6">
            <div className="border-b border-gray-200 mb-5"></div>
            {courses.map((course, index) => (
              <CourseCard
                key={course.id}
                course={course}
                isFirst={index === 0}
                isHighlighted={course.id === highlightedCourseId}
                onClick={handleCardClick}
              />
            ))}
          </div>
        </div>

        {/* Right Map Area - Now Interactive */}
        <InteractiveMap
          activeLevel={activeLevel}
          courses={courses}
          selectedCourseId={highlightedCourseId}
          onSelectCourse={setHighlightedCourseId}
          isFading={courses.some((c) => c._isFading)}
        />
      </div>
    </div>
  );
}

export default App; 