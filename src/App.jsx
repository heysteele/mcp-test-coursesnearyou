import React from 'react';
import InteractiveMap from './components/InteractiveMap';

const UserIcon = ({ className = "w-4 h-4 text-gray-600" }) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M10 10a4 4 0 100-8 4 4 0 000 8zM2 16a6 6 0 1116 0v2H2v-2z" />
  </svg>
);

const CheckIcon = ({ className = "w-4 h-4 text-[var(--brand-blue)]" }) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M16.707 5.293a1 1 0 0 0-1.414 0L8 12.586 4.707 9.293a1 1 0 1 0-1.414 1.414l4 4a1 1 0 0 0 1.414 0l8-8a1 1 0 0 0 0-1.414z"/>
  </svg>
);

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
            <span className="text-gray-400"> • </span>
            <span>{course.language}</span>
            <span className="text-gray-400"> • </span>
            <span>{course.price}</span>
            {course.level !== 'KIDS' && (
              <>
                <span className="text-gray-400"> • </span>
                <span>
                  {course.level === 'L1' ? '2 Days In-Person' : (course.level === 'L2' && course.days === 1 ? '1 Day In-Person, Online Components' : '2 Days In-Person')}
                </span>
              </>
            )}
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

  // Dropdown state
  const [isFilterOpen, setIsFilterOpen] = React.useState(false);
  const [l1Selection, setL1Selection] = React.useState('In-Person');
  const [l2Selection, setL2Selection] = React.useState('All Options');
  const filterBtnRef = React.useRef(null);
  const menuRef = React.useRef(null);

  const allCourses = React.useMemo(() => ([
    // Colorado (existing)
    { id: 1, name: 'CrossFit Roots', location: 'Boulder, CO', date: 'FEB 8-9', price: '$1,500', language: 'English', distance: '4 Miles Away', level: 'L1', days: 2, latitude: 40.0150, longitude: -105.2705 },
    { id: 2, name: 'CrossFit LoHi', location: 'Denver, CO', date: 'FEB 18-19', price: '$1,500', language: 'English', distance: '14 Miles Away', level: 'L1', days: 2, latitude: 39.7392, longitude: -104.9903 },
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
    { id: 5, name: 'CF Kids North', location: 'Broomfield, CO', date: 'APR 5', price: '$800', language: 'English', distance: '20 Miles Away', level: 'KIDS', days: 1, latitude: 39.9205, longitude: -105.0867 },

    // California
    { id: 14, name: 'CF San Francisco', location: 'San Francisco, CA', date: 'JUN 8-9', price: '$1,500', language: 'English', distance: '1250 Miles Away', level: 'L2', days: 2, latitude: 37.7749, longitude: -122.4194 },
    { id: 15, name: 'CF Los Angeles', location: 'Los Angeles, CA', date: 'JUL 20-21', price: '$1,500', language: 'English', distance: '830 Miles Away', level: 'L2', days: 2, latitude: 34.0522, longitude: -118.2437 },
    { id: 16, name: 'CF San Diego', location: 'San Diego, CA', date: 'AUG 3', price: '$1,200', language: 'English', distance: '795 Miles Away', level: 'L2', days: 1, latitude: 32.7157, longitude: -117.1611 },
    { id: 17, name: 'CF San Jose', location: 'San Jose, CA', date: 'JUL 13-14', price: '$1,500', language: 'English', distance: '1210 Miles Away', level: 'L1', days: 2, latitude: 37.3382, longitude: -121.8863 },

    // Texas
    { id: 18, name: 'CF Austin', location: 'Austin, TX', date: 'JUN 15-16', price: '$1,500', language: 'English', distance: '890 Miles Away', level: 'L2', days: 2, latitude: 30.2672, longitude: -97.7431 },
    { id: 19, name: 'CF Dallas', location: 'Dallas, TX', date: 'JUL 6', price: '$1,200', language: 'English', distance: '780 Miles Away', level: 'L2', days: 1, latitude: 32.7767, longitude: -96.7970 },
    { id: 20, name: 'CF Houston', location: 'Houston, TX', date: 'AUG 10-11', price: '$1,500', language: 'English', distance: '1020 Miles Away', level: 'L2', days: 2, latitude: 29.7604, longitude: -95.3698 },
    { id: 21, name: 'CF San Antonio', location: 'San Antonio, TX', date: 'SEP 7-8', price: '$1,500', language: 'English', distance: '960 Miles Away', level: 'L1', days: 2, latitude: 29.4241, longitude: -98.4936 },

    // Florida
    { id: 22, name: 'CF Miami', location: 'Miami, FL', date: 'JUN 22-23', price: '$1,500', language: 'English', distance: '1750 Miles Away', level: 'L2', days: 2, latitude: 25.7617, longitude: -80.1918 },
    { id: 23, name: 'CF Orlando', location: 'Orlando, FL', date: 'JUL 27', price: '$1,200', language: 'English', distance: '1650 Miles Away', level: 'L2', days: 1, latitude: 28.5383, longitude: -81.3792 },
    { id: 24, name: 'CF Tampa', location: 'Tampa, FL', date: 'AUG 17-18', price: '$1,500', language: 'English', distance: '1680 Miles Away', level: 'L1', days: 2, latitude: 27.9506, longitude: -82.4572 },

    // New York
    { id: 25, name: 'CF NYC', location: 'New York, NY', date: 'JUN 29-30', price: '$1,500', language: 'English', distance: '1770 Miles Away', level: 'L2', days: 2, latitude: 40.7128, longitude: -74.0060 },
    { id: 26, name: 'CF Buffalo', location: 'Buffalo, NY', date: 'JUL 13', price: '$1,200', language: 'English', distance: '1530 Miles Away', level: 'L2', days: 1, latitude: 42.8864, longitude: -78.8784 },
    { id: 27, name: 'CF Albany', location: 'Albany, NY', date: 'AUG 24-25', price: '$1,500', language: 'English', distance: '1680 Miles Away', level: 'L1', days: 2, latitude: 42.6526, longitude: -73.7562 },

    // Illinois
    { id: 28, name: 'CF Chicago', location: 'Chicago, IL', date: 'JUL 20-21', price: '$1,500', language: 'English', distance: '1000 Miles Away', level: 'L2', days: 2, latitude: 41.8781, longitude: -87.6298 },
    { id: 29, name: 'CF Naperville', location: 'Naperville, IL', date: 'AUG 10-11', price: '$1,500', language: 'English', distance: '1010 Miles Away', level: 'L1', days: 2, latitude: 41.7508, longitude: -88.1535 },

    // Washington
    { id: 30, name: 'CF Seattle', location: 'Seattle, WA', date: 'JUN 15-16', price: '$1,500', language: 'English', distance: '1020 Miles Away', level: 'L2', days: 2, latitude: 47.6062, longitude: -122.3321 },
    { id: 31, name: 'CF Tacoma', location: 'Tacoma, WA', date: 'JUL 6', price: '$1,200', language: 'English', distance: '1035 Miles Away', level: 'L2', days: 1, latitude: 47.2529, longitude: -122.4443 },
    { id: 32, name: 'CF Bellevue', location: 'Bellevue, WA', date: 'AUG 3-4', price: '$1,500', language: 'English', distance: '1015 Miles Away', level: 'L1', days: 2, latitude: 47.6101, longitude: -122.2015 },

    // Massachusetts
    { id: 33, name: 'CF Boston', location: 'Boston, MA', date: 'JUL 27-28', price: '$1,500', language: 'English', distance: '1775 Miles Away', level: 'L2', days: 2, latitude: 42.3601, longitude: -71.0589 },
    { id: 34, name: 'CF Worcester', location: 'Worcester, MA', date: 'SEP 7-8', price: '$1,500', language: 'English', distance: '1755 Miles Away', level: 'L1', days: 2, latitude: 42.2626, longitude: -71.8023 },

    // Georgia
    { id: 35, name: 'CF Atlanta', location: 'Atlanta, GA', date: 'AUG 17-18', price: '$1,500', language: 'English', distance: '1400 Miles Away', level: 'L2', days: 2, latitude: 33.7490, longitude: -84.3880 },
    { id: 36, name: 'CF Savannah', location: 'Savannah, GA', date: 'JUL 13', price: '$1,200', language: 'English', distance: '1550 Miles Away', level: 'L2', days: 1, latitude: 32.0809, longitude: -81.0912 },

    // Arizona
    { id: 37, name: 'CF Phoenix', location: 'Phoenix, AZ', date: 'JUN 22-23', price: '$1,500', language: 'English', distance: '600 Miles Away', level: 'L2', days: 2, latitude: 33.4484, longitude: -112.0740 },
    { id: 38, name: 'CF Tucson', location: 'Tucson, AZ', date: 'AUG 24', price: '$1,200', language: 'English', distance: '650 Miles Away', level: 'L2', days: 1, latitude: 32.2226, longitude: -110.9747 },

    // Pennsylvania
    { id: 39, name: 'CF Philadelphia', location: 'Philadelphia, PA', date: 'SEP 14-15', price: '$1,500', language: 'English', distance: '1700 Miles Away', level: 'L2', days: 2, latitude: 39.9526, longitude: -75.1652 },
    { id: 40, name: 'CF Pittsburgh', location: 'Pittsburgh, PA', date: 'JUL 20-21', price: '$1,500', language: 'English', distance: '1500 Miles Away', level: 'L1', days: 2, latitude: 40.4406, longitude: -79.9959 },

    // North Carolina
    { id: 41, name: 'CF Charlotte', location: 'Charlotte, NC', date: 'AUG 10-11', price: '$1,500', language: 'English', distance: '1500 Miles Away', level: 'L2', days: 2, latitude: 35.2271, longitude: -80.8431 },
    { id: 42, name: 'CF Raleigh', location: 'Raleigh, NC', date: 'JUL 27', price: '$1,200', language: 'English', distance: '1540 Miles Away', level: 'L2', days: 1, latitude: 35.7796, longitude: -78.6382 },

    // Kids courses in major metros
    { id: 43, name: 'CF Kids Central Park', location: 'New York, NY', date: 'JUN 29', price: '$800', language: 'English', distance: '1770 Miles Away', level: 'KIDS', days: 1, latitude: 40.7851, longitude: -73.9683 },
    { id: 44, name: 'CF Kids LA', location: 'Los Angeles, CA', date: 'JUL 6', price: '$800', language: 'English', distance: '830 Miles Away', level: 'KIDS', days: 1, latitude: 34.0522, longitude: -118.2437 },
    { id: 45, name: 'CF Kids Chicago', location: 'Chicago, IL', date: 'AUG 3', price: '$800', language: 'English', distance: '1000 Miles Away', level: 'KIDS', days: 1, latitude: 41.8781, longitude: -87.6298 },
    { id: 46, name: 'CF Kids Miami', location: 'Miami, FL', date: 'SEP 7', price: '$800', language: 'English', distance: '1750 Miles Away', level: 'KIDS', days: 1, latitude: 25.7617, longitude: -80.1918 },
  ]), []);

  const [courses, setCourses] = React.useState(allCourses);

  React.useEffect(() => {
    setCourses(prev => prev.map(c => ({ ...c, _isFading: true })));
    const t = setTimeout(() => {
      const filteredBase = allCourses.filter(c => {
        if (activeLevel === 'L1') return c.level === 'L1' && (l1Selection === 'In-Person' ? true : false);
        if (activeLevel === 'L2') {
          if (l2Selection === 'All Options') return c.level === 'L2';
          if (l2Selection === '2 Days In-Person') return c.level === 'L2' && c.days === 2;
          if (l2Selection === '1 Day In-Person + Online Components') return c.level === 'L2' && c.days === 1;
        }
        if (activeLevel === 'KIDS') return c.level === 'KIDS';
        return true;
      }).map(c => ({ ...c, _isFading: false }));
      setCourses(filteredBase);
      setHighlightedCourseId(null);
    }, 200);
    return () => clearTimeout(t);
  }, [activeLevel, allCourses, l1Selection, l2Selection]);

  const handleCardClick = (course) => {
    setHighlightedCourseId(course.id);
  };

  React.useEffect(() => {
    const onDocClick = (e) => {
      if (!isFilterOpen) return;
      if (!menuRef.current || !filterBtnRef.current) return;
      if (!menuRef.current.contains(e.target) && !filterBtnRef.current.contains(e.target)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [isFilterOpen]);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') setIsFilterOpen(false);
  };

  const renderFilterDropdown = () => {
    const Trigger = ({ label, isTruncated }) => (
      <button ref={filterBtnRef} aria-haspopup="listbox" aria-expanded={isFilterOpen} className="dropdown-button rounded-3xl px-4 py-3 flex items-center gap-2 w-full" onClick={() => setIsFilterOpen(v => !v)}>
        <UserIcon />
        <span className={`text-gray-900 text-sm flex-1 ${isTruncated ? 'truncate' : ''}`}>{label}</span>
        <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414z"/></svg>
      </button>
    );

    if (activeLevel === 'L1') {
      return (
        <div className="dropdown-container w-full" onKeyDown={onKeyDown}>
          <Trigger label={l1Selection} />
          {isFilterOpen && (
            <ul ref={menuRef} role="listbox" className="dropdown-menu w-full" tabIndex={-1}>
              <li role="option" aria-selected={l1Selection==='In-Person'} className="dropdown-item flex items-center gap-3" onClick={() => { setL1Selection('In-Person'); setIsFilterOpen(false); }}>
                <div className="flex-1">
                  <div className="text-gray-900 font-semibold text-sm">In-Person</div>
                  <span className="dropdown-subtext">5 Year Credential</span>
                </div>
                {l1Selection==='In-Person' && <CheckIcon />}
              </li>
              <li role="option" aria-selected={l1Selection==='Online'} className="dropdown-item flex items-center gap-3" onClick={() => { setL1Selection('Online'); setIsFilterOpen(false); }}>
                <div className="flex-1">
                  <div className="text-gray-900 font-semibold text-sm">Online</div>
                  <span className="dropdown-subtext">3 Year Credential</span>
                </div>
                {l1Selection==='Online' && <CheckIcon />}
              </li>
            </ul>
          )}
        </div>
      );
    }

    return (
      <div className="dropdown-container w-full" onKeyDown={onKeyDown}>
        <Trigger label={l2Selection} isTruncated />
        {isFilterOpen && (
          <ul ref={menuRef} role="listbox" className="dropdown-menu w-full" tabIndex={-1}>
            {['All Options','2 Days In-Person','1 Day In-Person + Online Components'].map(opt => (
              <li key={opt} role="option" aria-selected={l2Selection===opt} className="dropdown-item flex items-center gap-3" onClick={() => { setL2Selection(opt); setIsFilterOpen(false); }}>
                <div className="flex-1">
                  <div className={`text-gray-900 font-semibold text-sm ${opt === '1 Day In-Person + Online Components' ? 'clamp-2-lines' : 'whitespace-nowrap overflow-hidden text-ellipsis'}`}>{opt}</div>
                  {opt !== 'All Options' && (
                    <span className="dropdown-subtext">5 Year Credential</span>
                  )}
                </div>
                {l2Selection===opt && <CheckIcon />}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white font-inter">
      <header className="bg-black">
        <div className="bg-black border-b border-gray-700">
          <div className="max-w-full px-8 py-3">
            <div className="flex justify-end">
              <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Open a CrossFit Gym</span>
            </div>
          </div>
        </div>
        <div className="flex h-[76px]">
          <div className="bg-black border-r border-gray-700 px-8 flex items-center">
            <img src="/images/crossfit-logo.png" alt="CrossFit" className="h-8 w-auto object-contain" />
          </div>
          <div className="bg-black flex-1 flex items-center justify-between px-8">
            <nav className="flex items-center h-full gap-8">
              <div className="nav-item gap-2 text-white font-din uppercase tracking-wider text-sm">
                <span>Getting Started</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414z"/>
                </svg>
              </div>
              <div className="nav-item gap-2 text-white font-din uppercase tracking-wider text-sm border-b-2 border-blue-500">
                <span>Courses</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414z"/>
                </svg>
              </div>
              <div className="nav-item gap-2 text-white font-din uppercase tracking-wider text-sm">
                <span>Workouts</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 0 1 0-1.414z"/>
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
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 text-white bg-black rounded-full px-4 py-3">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"/>
                </svg>
                <span className="font-din uppercase tracking-wider text-sm">Find a Gym</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 0 1 1.414 0L10 10.586l3.293-3.293a1 1 0 01-1.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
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

      <div className="flex h-screen">
        <div className="w-[424px] min-w-[375px] max-w-[580px] flex flex-col">
          <div className="bg-white border-b border-gray-300">
            <div className="flex h-[72px]">
              <button onClick={() => setActiveLevel('L1')} className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-3 border-b-2 ${activeLevel === 'L1' ? 'bg-[var(--surface-primary-active)] border-[var(--brand-blue)]' : 'bg-white opacity-80 border-transparent'}`}>
                <img src="/images/l1-badge.png" alt="Level 1 Badge" className="w-8 h-8 object-contain" />
                <span className="text-gray-900 text-sm font-bold">Level 1</span>
              </button>
              <button onClick={() => setActiveLevel('L2')} className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-3 border-b-2 ${activeLevel === 'L2' ? 'bg-[var(--surface-primary-active)] border-[var(--brand-blue)]' : 'bg-white opacity-80 border-transparent'}`}>
                <img src="/images/l2-badge.png" alt="Level 2 Badge" className="w-8 h-8 object-contain" />
                <span className="text-gray-900 text-sm">Level 2</span>
              </button>
              <button onClick={() => setActiveLevel('KIDS')} className={`flex-1 flex flex-col items-center justify-center gap-1 px-4 py-3 border-b-2 ${activeLevel === 'KIDS' ? 'bg-[var(--surface-primary-active)] border-[var(--brand-blue)]' : 'bg-white opacity-80 border-transparent'}`}>
                <img src="/images/kids-badge.png" alt="Kids Badge" className="w-8 h-8 object-contain" />
                <span className="text-gray-900 text-sm">Kids</span>
              </button>
            </div>
          </div>

          <div className="bg-white p-4 shadow-lg rounded-bl-3xl rounded-br-3xl">
            <div className="flex gap-4">
              <div className="flex-1 min-w-0">
                {renderFilterDropdown()}
              </div>
              <div className="flex-1">
                <div className="bg-gray-100 rounded-3xl px-4 py-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.05 4.05a7 7 0 1 1 9.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"/>
                  </svg>
                  <span className="text-gray-900 text-sm flex-1">Boulder, CO</span>
                  <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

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