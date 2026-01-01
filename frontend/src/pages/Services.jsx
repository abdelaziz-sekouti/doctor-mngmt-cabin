import { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHeartbeat,
  faUserMd,
  faBaby,
  faBrain,
  faTooth,
  faEye,
  faBone,
  faAllergies,
  faLungs,
  faXRay,
  faFlask,
  faHandHoldingMedical,
  faCalendarCheck
} from '@fortawesome/free-solid-svg-icons';
import WhatsAppChat from '../components/WhatsAppChat';

const Services = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  const categories = [
    { id: 'all', name: 'All Services', icon: faHeartbeat },
    { id: 'primary', name: 'Primary Care', icon: faUserMd },
    { id: 'specialized', name: 'Specialized', icon: faBrain },
    { id: 'diagnostic', name: 'Diagnostic', icon: faXRay },
  ];

  const services = [
    {
      id: 1,
      category: 'primary',
      title: 'General Medicine',
      icon: faUserMd,
      description: 'Comprehensive health check-ups, treatment for common illnesses, and preventive care.',
      features: ['Annual check-ups', 'Vaccinations', 'Health screenings', 'Chronic disease management'],
      duration: '30-45 min',
    },
    {
      id: 2,
      category: 'specialized',
      title: 'Cardiology',
      icon: faHeartbeat,
      description: 'Complete heart care including diagnostics, treatment, and rehabilitation.',
      features: ['ECG & Echocardiogram', 'Stress testing', 'Cardiac rehabilitation', 'Hypertension management'],
      duration: '45-60 min',
    },
    {
      id: 3,
      category: 'specialized',
      title: 'Pediatrics',
      icon: faBaby,
      description: 'Specialized healthcare for infants, children, and adolescents.',
      features: ['Newborn care', 'Growth monitoring', 'Vaccination programs', 'Pediatric emergencies'],
      duration: '30-45 min',
    },
    {
      id: 4,
      category: 'specialized',
      title: 'Neurology',
      icon: faBrain,
      description: 'Diagnosis and treatment of disorders of the nervous system.',
      features: ['Headache management', 'Stroke prevention', 'Neurological examinations', 'Memory disorders'],
      duration: '45-60 min',
    },
    {
      id: 5,
      category: 'specialized',
      title: 'Dentistry',
      icon: faTooth,
      description: 'Complete oral healthcare including preventive and cosmetic dentistry.',
      features: ['Dental check-ups', 'Fillings & extractions', 'Teeth cleaning', 'Cosmetic procedures'],
      duration: '30-60 min',
    },
    {
      id: 6,
      category: 'specialized',
      title: 'Ophthalmology',
      icon: faEye,
      description: 'Eye care services including vision correction and eye disease treatment.',
      features: ['Vision testing', 'Eye examinations', 'Glaucoma screening', 'Eye infections'],
      duration: '30-45 min',
    },
    {
      id: 7,
      category: 'specialized',
      title: 'Orthopedics',
      icon: faBone,
      description: 'Treatment of musculoskeletal conditions, injuries, and diseases.',
      features: ['Fracture care', 'Joint pain treatment', 'Sports medicine', 'Physical therapy'],
      duration: '45-60 min',
    },
    {
      id: 8,
      category: 'primary',
      title: 'Allergy & Immunology',
      icon: faAllergies,
      description: 'Diagnosis and treatment of allergies, asthma, and immune system disorders.',
      features: ['Allergy testing', 'Asthma management', 'Immunotherapy', 'Desensitization'],
      duration: '30-45 min',
    },
    {
      id: 9,
      category: 'specialized',
      title: 'Pulmonology',
      icon: faLungs,
      description: 'Respiratory system care including lungs and breathing disorders.',
      features: ['Pulmonary function tests', 'Asthma & COPD care', 'Sleep disorders', 'Respiratory infections'],
      duration: '45-60 min',
    },
    {
      id: 10,
      category: 'diagnostic',
      title: 'Radiology',
      icon: faXRay,
      description: 'Advanced imaging services for accurate diagnosis.',
      features: ['X-rays', 'Ultrasound', 'CT scans', 'MRI interpretation'],
      duration: '15-45 min',
    },
    {
      id: 11,
      category: 'diagnostic',
      title: 'Laboratory Services',
      icon: faFlask,
      description: 'Complete laboratory testing for accurate diagnosis.',
      features: ['Blood tests', 'Urinalysis', 'Pathology', 'Genetic testing'],
      duration: '15-30 min',
    },
    {
      id: 12,
      category: 'primary',
      title: 'Emergency Care',
      icon: faHandHoldingMedical,
      description: '24/7 emergency medical services for urgent health needs.',
      features: ['Urgent care', 'Trauma care', 'Life support', 'Emergency procedures'],
      duration: 'Immediate',
    },
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Medical Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl">
              We offer comprehensive healthcare services to meet all your medical needs. 
              Our experienced team is dedicated to providing you with the best possible care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white shadow-sm sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FontAwesomeIcon icon={category.icon} />
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                  <FontAwesomeIcon icon={service.icon} className="text-4xl mb-4" />
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                  <div className="flex items-center mt-2 text-blue-100">
                    <FontAwesomeIcon icon={faCalendarCheck} className="mr-2" />
                    <span className="text-sm">{service.duration}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                    Book Consultation
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredServices.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <FontAwesomeIcon icon={faHeartbeat} className="text-6xl text-gray-300 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">
                No services found in this category
              </h3>
              <p className="text-gray-500">
                Try selecting a different category to see our available services.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need a Specialized Service?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Our team of specialists is ready to provide you with the care you need. 
            Contact us to schedule an appointment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              <FontAwesomeIcon icon={faCalendarCheck} className="mr-2" />
              Book Appointment
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/30 transition-all duration-300 transform hover:scale-105 border border-white/30">
              Call Us Now
            </button>
          </div>
        </motion.div>
      </section>

      {/* WhatsApp Chat */}
      <WhatsAppChat />
    </div>
  );
};

export default Services;