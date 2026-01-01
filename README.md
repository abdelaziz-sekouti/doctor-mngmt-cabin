# Cabin Doctor Management System

A comprehensive medical appointment and patient management system with React frontend and Node.js backend.

## 🏥 Project Overview

This is a full-stack doctor management cabin application that provides:
- Patient appointment booking
- Doctor profiles and availability
- Medical service listings
- Patient dashboard
- Real-time WhatsApp integration
- Responsive mobile-first design

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation & Setup

1. **Clone and setup frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on: `http://localhost:5173`

2. **Setup backend:**
   ```bash
   cd server
   npm install
   npm run dev
   ```
   Backend API runs on: `http://localhost:3001`

3. **Access the application:**
   - Frontend Website: `http://localhost:5173`
   - Backend API: `http://localhost:3001`
   - API Documentation: `http://localhost:3001`

## 📁 Project Structure

```
doctor-mngmt-cabin/
├── frontend/                 # React Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   └── main.jsx         # App entry point
│   ├── package.json
│   └── vite.config.js
├── server/                   # Node.js + Express API
│   ├── server.js            # Main server file
│   ├── test-api.js          # API testing script
│   ├── .env.example        # Environment variables template
│   └── package.json
├── AGENTS.md               # Development guidelines
└── README.md              # This file
```

## 🛠️ Technologies Used

### Frontend
- **React 19** - Modern UI framework
- **Vite 7** - Fast build tool
- **Tailwind CSS 3** - Utility-first styling
- **React Router 6** - Client-side routing
- **Framer Motion** - Animations
- **FontAwesome** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express 4** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Morgan** - Request logging

## 🔧 Development Commands

### Frontend (in `/frontend`)
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run preview      # Preview production build
```

### Backend (in `/server`)
```bash
npm run dev          # Start with nodemon (auto-reload)
npm start            # Start production server
node test-api.js     # Run API tests
```

## 📡 API Endpoints

- `GET /api/health` - Health check
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/doctors` - List doctors
- `GET /api/services` - Medical services
- `GET /api/appointments` - User appointments (auth)
- `POST /api/appointments` - Book appointment (auth)
- `POST /api/contact` - Contact form

## 🔒 Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Rate limiting for API protection
- ✅ CORS configuration
- ✅ Request logging
- ✅ Responsive design
- ✅ Mobile-first approach
- ✅ WhatsApp integration
- ✅ Medical appointment scheduling
- ✅ Patient management
- ✅ Doctor profiles

## 🌐 Environment Variables

Copy `server/.env.example` to `server/.env` and configure:

```env
PORT=3001
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
```

## 🧪 Testing

Run comprehensive API tests:
```bash
cd server
node test-api.js
```

## 📱 Features Pages

- **Home** - Hero section with medical services preview
- **About** - Clinic information and staff
- **Services** - Detailed medical services
- **Blog** - Medical articles and news
- **Contact** - Contact form and location
- **Dashboard** - Patient appointment management

## 🎨 Design

- **Color Scheme**: Blue medical theme
- **Typography**: Clean, professional fonts
- **Responsive**: Mobile-first design
- **Animations**: Smooth transitions with Framer Motion
- **Icons**: FontAwesome medical icons

## 📄 License

ISC License

---

**Cabin Doctor Management System** - Professional healthcare management solution