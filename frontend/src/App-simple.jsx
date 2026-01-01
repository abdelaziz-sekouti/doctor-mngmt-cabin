import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';

// Simple test components
const Home = () => (
  <div className="min-h-screen bg-blue-50 p-8">
    <h1 className="text-4xl font-bold text-blue-600 mb-4">Cabin Doctor Home</h1>
    <p className="text-lg">Welcome to your medical management system!</p>
  </div>
);

const About = () => (
  <div className="min-h-screen bg-gray-50 p-8">
    <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
    <p className="text-lg">Learn more about our medical practice.</p>
  </div>
);

const Services = () => (
  <div className="min-h-screen bg-green-50 p-8">
    <h1 className="text-4xl font-bold text-green-600 mb-4">Our Services</h1>
    <p className="text-lg">Comprehensive medical care for your needs.</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;