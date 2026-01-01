import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCalendarCheck, 
  faPhone, 
  faMapMarkerAlt, 
  faClock,
  faHeartbeat,
  faUserMd,
  faAmbulance
} from '@fortawesome/free-solid-svg-icons';
import WhatsAppChat from '../components/WhatsAppChat';

const Home = () => {
  const [heroImage, setHeroImage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch a medical image from Unsplash
    const fetchHeroImage = async () => {
      try {
        const response = await fetch(
          'https://api.unsplash.com/photos/random?query=medical,doctor,clinic&orientation=landscape&client_id=YOUR_UNSPLASH_ACCESS_KEY'
        );
        
        // For demo purposes, use a placeholder image
        setHeroImage('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&h=1080&fit=crop');
        setIsLoading(false);
      } catch (error) {
        // Fallback to a default medical image
        setHeroImage('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&h=1080&fit=crop');
        setIsLoading(false);
      }
    };

    fetchHeroImage();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const services = [
    {
      icon: faHeartbeat,
      title: 'General Medicine',
      description: 'Comprehensive health check-ups and treatment for common illnesses.',
    },
    {
      icon: faUserMd,
      title: 'Specialist Consultations',
      description: 'Expert care from specialized doctors in various medical fields.',
    },
    {
      icon: faAmbulance,
      title: 'Emergency Care',
      description: '24/7 emergency medical services for urgent health needs.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {isLoading ? (
            <div className="w-full h-full bg-gray-900"></div>
          ) : (
            <img
              src={heroImage}
              alt="Medical Clinic"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 to-blue-900/60"></div>
        </div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
          >
            Your Health is Our Priority
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl mb-8 text-blue-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            Professional medical care in the heart of Marrakesh. 
            Experience compassionate healthcare with our dedicated team.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <Link
              to="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FontAwesomeIcon icon={faCalendarCheck} className="mr-2" />
              Book Appointment
            </Link>
            
            <a
              href="tel:+212612236660"
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 border border-white/30"
            >
              <FontAwesomeIcon icon={faPhone} className="mr-2" />
              Call Now
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Info Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div variants={itemVariants} className="group">
              <FontAwesomeIcon 
                icon={faMapMarkerAlt} 
                className="text-4xl mb-4 text-blue-200 group-hover:scale-110 transition-transform duration-300" 
              />
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-blue-100">
                Derb Boualam N185 Syba<br />
                Marrakesh, Morocco
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="group">
              <FontAwesomeIcon 
                icon={faPhone} 
                className="text-4xl mb-4 text-blue-200 group-hover:scale-110 transition-transform duration-300" 
              />
              <h3 className="text-xl font-semibold mb-2">Call Anytime</h3>
              <p className="text-blue-100">
                Phone: +212 612-236660<br />
                WhatsApp Available
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="group">
              <FontAwesomeIcon 
                icon={faClock} 
                className="text-4xl mb-4 text-blue-200 group-hover:scale-110 transition-transform duration-300" 
              />
              <h3 className="text-xl font-semibold mb-2">Working Hours</h3>
              <p className="text-blue-100">
                Mon-Fri: 8:00 AM - 8:00 PM<br />
                Sat-Sun: 9:00 AM - 6:00 PM
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive medical services to ensure your well-being and recovery.
            </p>
          </div>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="text-blue-600 mb-6">
                  <FontAwesomeIcon icon={service.icon} className="text-5xl" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              View All Services
            </Link>
          </div>
        </motion.div>
      </section>

      {/* WhatsApp Chat */}
      <WhatsAppChat />
    </div>
  );
};

export default Home;