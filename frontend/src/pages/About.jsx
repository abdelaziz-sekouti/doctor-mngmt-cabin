import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUserMd, 
  faAward, 
  faHeart, 
  faStethoscope,
  faHandHoldingMedical
} from '@fortawesome/free-solid-svg-icons';
import WhatsAppChat from '../components/WhatsAppChat';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Lead Physician',
      experience: '15+ years',
      education: 'MD, University of Marrakesh',
      image: 'https://images.unsplash.com/photo-1559839734-56a0b548bb43?w=300&h=300&fit=crop&crop=face',
      specialties: ['General Medicine', 'Internal Medicine', 'Preventive Care'],
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Cardiologist',
      experience: '12+ years',
      education: 'MD, Harvard Medical School',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face',
      specialties: ['Cardiology', 'Heart Health', 'Cardiac Rehabilitation'],
    },
    {
      name: 'Dr. Emily Rodriguez',
      role: 'Pediatrician',
      experience: '8+ years',
      education: 'MD, Johns Hopkins University',
      image: 'https://images.unsplash.com/photo-1594824475065-8c2fd19d1e0d?w=300&h=300&fit=crop&crop=face',
      specialties: ['Pediatrics', 'Child Development', 'Vaccinations'],
    },
  ];

  const values = [
    {
      icon: faHeart,
      title: 'Compassionate Care',
      description: 'We treat every patient with empathy, respect, and personalized attention.',
    },
    {
      icon: faStethoscope,
      title: 'Excellence',
      description: 'We maintain the highest standards of medical practice and continuous learning.',
    },
    {
      icon: faHandHoldingMedical,
      title: 'Accessibility',
      description: 'Quality healthcare should be accessible to everyone in our community.',
    },
    {
      icon: faAward,
      title: 'Innovation',
      description: 'We embrace modern medical technology and treatment methods.',
    },
  ];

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Cabin Doctor</h1>
            <p className="text-xl text-blue-100 max-w-3xl">
              For over a decade, we've been providing exceptional healthcare services to the Marrakesh community. 
              Our mission is to deliver compassionate, comprehensive medical care in a comfortable and modern environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Cabin Doctor, our mission is to provide exceptional healthcare services that improve 
                the quality of life for our patients. We combine medical expertise with compassionate care 
                to ensure every patient receives personalized treatment.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We are committed to making healthcare accessible, affordable, and effective for everyone 
                in Marrakesh and surrounding areas.
              </p>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To be the leading healthcare provider in Marrakesh, known for our innovative approaches 
                to patient care, advanced medical technology, and unwavering commitment to community health.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We envision a healthier future for our community, where quality medical care is a right 
                enjoyed by all.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do at Cabin Doctor.
            </p>
          </div>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
              >
                <div className="text-blue-600 mb-6">
                  <FontAwesomeIcon icon={value.icon} className="text-4xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-white">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated team of medical professionals is here to serve you.
            </p>
          </div>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-gray-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-w-1 aspect-h-1 w-full h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 mb-3">{member.experience} of experience</p>
                  <p className="text-sm text-gray-500 mb-4">{member.education}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="group"
            >
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-blue-100">Patients Treated</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="group"
            >
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Years Experience</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="group"
            >
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Emergency Care</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="group"
            >
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Patient Satisfaction</div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* WhatsApp Chat */}
      <WhatsAppChat />
    </div>
  );
};

export default About;