# AGENTS.md

This file contains guidelines and commands for agentic coding agents working in this React + Vite doctor management cabin project.

## Project Overview

This is a React 19 + Vite 7 application for a doctor management cabin system. The project uses modern JavaScript (ES modules), JSX syntax, and follows React best practices.

**Current Stack**: React + Tailwind CSS (Node.js backend pending)
- **Frontend**: React 19 + Vite 7 (✅ implemented)
- **Styling**: Tailwind CSS v4 (✅ implemented with @tailwindcss/vite plugin)
- **Icons**: FontAwesome (✅ implemented)
- **Animations**: Framer Motion (✅ implemented)
- **HTTP Client**: Axios (✅ implemented)
- **Routing**: React Router DOM v7 (✅ implemented)
- **Backend**: Node.js Express (❌ not yet implemented - only package.json exists)

## Build & Development Commands

### Core Commands
- `npm run dev` - Start development server with hot reload (http://localhost:5173)
- `npm run build` - Build for production (outputs to `dist/`)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint on all source files

### Testing Commands
- No test framework is currently configured
- Recommended: Install Vitest with `npm install -D vitest @vitest/ui @testing-library/react @testing-library/jest-dom`
- Add test script: `"test": "vitest"`
- Single test command: `npm test -- <test-file>` (when test framework added)
- Watch mode: `npm test -- --watch`
- Run tests for specific component: `npm test -- components/Navigation.test.jsx`
- Run tests in UI mode: `npm run test:ui` (if configured)

## Code Style Guidelines

### File Structure & Naming
- Use `.jsx` extension for React components
- Use `.js` for utility/non-React files
- Component files should be PascalCase (e.g., `DoctorCard.jsx`)
- Utility files should be camelCase (e.g., `apiHelpers.js`)
- No separate CSS files needed (using Tailwind CSS)

### Import Organization
```jsx
// 1. React and React Router imports first
import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// 2. Third-party libraries
import axios from 'axios'
import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

// 3. Internal imports (relative paths)
import Navigation from './components/Navigation'
import WhatsAppChat from './components/WhatsAppChat'
import { api } from './services/api'
```

### Component Patterns
- Use functional components with hooks
- Export components as default: `export default ComponentName`
- Use PascalCase for component names
- Props should be camelCase
- Use destructuring for props: `function DoctorCard({ name, specialty })`

### Tailwind CSS Guidelines
- Use Tailwind classes for all styling (no separate CSS files)
- Follow responsive-first design: `className="md:w-1/2 lg:w-1/3"`
- Use semantic color tokens: `className="bg-blue-600 text-white"` (primary: blue-600)
- Leverage Tailwind's spacing system: `className="p-4 m-2"`
- Use component variants with conditional classes for navigation states
- Apply transitions: `className="transition-all duration-300 transform hover:scale-105"`
- Use backdrop-blur for modern effects: `className="backdrop-blur-sm bg-white/10"`
- Custom CSS should be avoided unless absolutely necessary
- Use gradient backgrounds: `className="bg-gradient-to-r from-blue-600 to-blue-700"`

### FontAwesome Icons
- Import from @fortawesome/react-fontawesome
- Use specific icon imports: `import { faUser, faCalendar } from '@fortawesome/free-solid-svg-icons'`
- Icon usage: `<FontAwesomeIcon icon={faUser} className="w-4 h-4" />`
- Common medical icons: faUserMd, faHeartbeat, faAmbulance, faCalendarAlt, faMapMarkerAlt, faPhone, faClock

### Framer Motion Integration
- Use `motion` components for animations
- Implement stagger animations for lists: `staggerChildren: 0.2`
- Use `whileInView` for scroll-triggered animations
- Apply smooth transitions: `transition={{ duration: 0.8 }}`
- Use viewport detection: `viewport={{ once: true }}`
- Animate on mount: `initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}`
- Create variant objects for reusable animations:
  ```jsx
  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }
  ```

### State Management
- Use `useState` for local state
- Use `useEffect` for side effects with proper cleanup
- Prefer functional updates: `setCount(prev => prev + 1)`
- Avoid direct state mutations
- Consider Context API for global state (auth, theme, etc.)
- Use `useLocation` from react-router-dom for route-based state
- Example pattern for navigation state:
  ```jsx
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setIsOpen(false), [location])
  ```

### API Integration
- Use axios for HTTP requests (configured in `src/services/api.js`)
- Base URL: `http://localhost:3001/api` (configurable via VITE_API_URL)
- Request interceptor logs all requests to console
- Response interceptor handles errors with console.error
- Use try-catch for async operations
- Example: `api.get('/doctors').then(response => setDoctors(response.data))`
- Timeout: 10 seconds, Content-Type: application/json
- All API calls should be in service files, not directly in components

### JSX & HTML
- Use self-closing tags for empty elements: `<div />`
- Use fragments for multiple root elements: `<>...</>` or `<Fragment>...</Fragment>`
- Use className instead of class
- Use htmlFor instead of for
- Use semantic HTML elements for accessibility

### Error Handling
- Use try-catch blocks for async operations
- Implement error boundaries for React errors
- Provide meaningful error messages to users
- Log errors appropriately for debugging
- Use Tailwind classes for error styling

### Performance
- Use `React.memo` for expensive components
- Implement proper dependency arrays in hooks
- Avoid unnecessary re-renders
- Use lazy loading for large components
- Optimize Tailwind CSS usage with PurgeCSS (built-in with v4)

### ESLint Configuration
The project uses ESLint with:
- React Hooks plugin for hook rules
- React Refresh plugin for HMR
- Custom rule: `no-unused-vars` ignores variables starting with uppercase or underscore
- Flat config format with `eslint.config.js`
- Target files: `**/*.{js,jsx}`
- Ignores: `dist/` directory

### Type Safety
- Currently using JavaScript (not TypeScript)
- Consider PropTypes for runtime type checking
- Use JSDoc comments for complex functions
- Maintain consistent prop types across components

### Git & Version Control
- Follow conventional commit messages: `feat:`, `fix:`, `docs:`, etc.
- Commit frequently with descriptive messages
- Include `.gitignore` for node_modules, dist, and local files

### Environment Configuration
- Use `.env` files for environment variables
- Never commit `.env` files to version control
- Use `import.meta.env` for Vite environment access
- Prefix API URLs and sensitive config

### Development Workflow
1. Run `npm run dev` to start development
2. Make changes and see hot reload
3. Run `npm run lint` before committing
4. Test manually in browser
5. Build with `npm run build` before deployment

### Backend Development Commands
The server is now fully implemented and ready to use:

**Server Commands:**
- `cd server && npm run dev` - Start server with nodemon (port 3001) ✅
- `cd server && npm start` - Start production server ✅
- `cd server && node test-api.js` - Run comprehensive API tests ✅

**Backend Implementation:**
- ✅ Created `server/server.js` as main entry point
- ✅ Express.js v4.18.2 (downgraded from v5.x for compatibility)
- ✅ Full REST API with authentication, appointments, doctors, services
- ✅ JWT-based authentication with bcrypt password hashing
- ✅ Rate limiting, CORS, security headers with helmet
- ✅ Request logging with morgan
- ✅ In-memory data storage (database integration ready)
- ✅ Sample medical data included

**Available API Endpoints:**
- `GET /api/health` - Health check
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/doctors` - List doctors
- `GET /api/doctors/:id` - Get specific doctor
- `GET /api/services` - Available medical services
- `POST /api/contact` - Contact form submission
- `GET /api/appointments` - Get user appointments (protected)
- `POST /api/appointments` - Book appointment (protected)
- `GET /api/patients/profile` - Get patient profile (protected)
- `POST /api/patients/profile` - Create/update profile (protected)

**Server Dependencies:**
```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5", 
  "helmet": "^8.1.0",
  "bcryptjs": "^3.0.3",
  "jsonwebtoken": "^9.0.3",
  "dotenv": "^17.2.3",
  "express-rate-limit": "^8.2.1",
  "morgan": "^1.10.1",
  "nodemon": "^3.1.11"
}
```

### Security Best Practices
- Never commit secrets or API keys
- Use environment variables for sensitive data
- Sanitize user inputs
- Implement proper authentication/authorization
- Use HTTPS in production
- Follow HIPAA compliance for medical data

### Browser Compatibility
- Target modern browsers (ES2020+)
- Use Vite's browser compatibility features
- Test in Chrome, Firefox, Safari, Edge
- Tailwind CSS v4 handles most compatibility needs

### Code Quality
- Write readable, self-documenting code
- Use meaningful variable and function names
- Keep functions small and focused
- Add comments for complex logic only
- Follow DRY (Don't Repeat Yourself) principle

### File Organization
```
src/
├── components/     # Reusable UI components (Navigation.jsx, WhatsAppChat.jsx)
├── pages/         # Page-level components (Home.jsx, About.jsx, Services.jsx, Blog.jsx, BlogPost.jsx, Contact.jsx, Dashboard.jsx)
├── hooks/         # Custom React hooks (create as needed)
├── utils/         # Utility functions (create as needed)
├── services/      # API and data services (api.js, index.js)
└── assets/        # Static assets (create as needed)

server/ (backend - not implemented yet)
├── index.js       # Main server entry point (to be created)
├── routes/        # API routes (to be created)
├── models/        # Database models (to be created)
├── middleware/    # Express middleware (to be created)
└── utils/         # Server utilities (to be created)
```

## Working with Existing Components

### Navigation Component
- Location: `src/components/Navigation.jsx`
- Features: Responsive navigation, scroll detection, mobile menu
- Icons: Uses FontAwesome icons for all navigation items
- State management: Uses useState for menu toggle, scroll position
- Pattern: Follows active route highlighting with conditional classes

### WhatsAppChat Component
- Location: `src/components/WhatsAppChat.jsx`
- Purpose: Provides WhatsApp integration for patient communication
- Should be included on all pages for consistent user experience

### Pages Structure
- All pages follow consistent structure with hero sections
- Home.jsx includes Unsplash image fetching (demo purposes)
- Each page uses motion components for animations
- Responsive design with Tailwind breakpoints

## Project-Specific Patterns

### Medical Application Requirements
- This is a medical application - prioritize accuracy and user safety
- Follow HIPAA compliance guidelines for any patient data handling
- Maintain professional medical environment aesthetics
- Use appropriate medical terminology and icons
- Ensure accessibility for users with disabilities

### Animation Patterns
- Use consistent transition duration: `duration-300` for UI interactions
- Use `duration-800` for scroll-triggered animations
- Apply hover effects with `hover:scale-105` for interactive elements
- Use backdrop-blur effects for overlays and modals

### Color Scheme
- Primary: Blue (`blue-600`, `blue-700`)
- Secondary: White/Gray scale for backgrounds
- Medical: Use appropriate medical icons and imagery
- Contrast: Ensure WCAG AA compliance for text readability

## Notes for Agents

- This is a medical application - prioritize accuracy and user safety
- Follow HIPAA compliance guidelines for any patient data handling
- Use semantic HTML for accessibility
- Implement proper ARIA labels for screen readers
- Test thoroughly before deploying changes
- Consider mobile-first responsive design with Tailwind CSS
- Maintain clean, professional UI suitable for medical environment
- Leverage Tailwind CSS v4 features and modern CSS capabilities
- Server backend exists in `/server` but only has package.json - actual implementation needed
- Frontend is fully functional and production-ready
- All routes are defined in App.jsx - add new routes there
- Maintain consistent styling patterns across all components