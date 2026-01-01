import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBars, 
  faTimes, 
  faHome, 
  faUserMd, 
  faCalendarAlt, 
  faBlog, 
  faPhone, 
  faUser
} from '@fortawesome/free-solid-svg-icons';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { path: '/', icon: faHome, text: 'Home' },
    { path: '/about', icon: faUserMd, text: 'About' },
    { path: '/services', icon: faCalendarAlt, text: 'Services' },
    { path: '/blog', icon: faBlog, text: 'Blog' },
    { path: '/contact', icon: faPhone, text: 'Contact' },
    { path: '/dashboard', icon: faUser, text: 'Dashboard' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className={`flex items-center space-x-3 text-xl font-bold transition-colors ${
              isScrolled ? 'text-blue-600' : 'text-white'
            }`}
          >
            <FontAwesomeIcon icon={faUserMd} className="text-2xl" />
            <span>Cabin Doctor</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 transition-all duration-200 hover:scale-105 ${
                  location.pathname === item.path
                    ? isScrolled 
                      ? 'text-blue-600 font-semibold' 
                      : 'text-white font-semibold'
                    : isScrolled 
                      ? 'text-gray-700 hover:text-blue-600' 
                      : 'text-gray-200 hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="text-sm" />
                <span>{item.text}</span>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            <FontAwesomeIcon 
              icon={isOpen ? faTimes : faBars} 
              className="text-xl" 
            />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-64' : 'max-h-0'
        }`}>
          <div className={`py-4 space-y-2 ${
            isScrolled ? 'bg-white' : 'bg-blue-900/95 backdrop-blur-sm'
          } rounded-lg mt-2`}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 transition-all duration-200 ${
                  location.pathname === item.path
                    ? isScrolled 
                      ? 'text-blue-600 bg-blue-50 font-semibold' 
                      : 'text-white bg-white/10 font-semibold'
                    : isScrolled 
                      ? 'text-gray-700 hover:bg-gray-100' 
                      : 'text-gray-200 hover:bg-white/10'
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="text-sm w-5" />
                <span>{item.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;