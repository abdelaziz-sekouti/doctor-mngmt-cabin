import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faCalendar, 
  faClock, 
  faTag, 
  faSearch,
  faBookMedical,
  faHeartbeat,
  faBrain,
  faBaby,
  faTooth
} from '@fortawesome/free-solid-svg-icons';
import WhatsAppChat from '../components/WhatsAppChat';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  // Sample blog posts data
  const samplePosts = [
    {
      id: 1,
      title: '10 Tips for Maintaining a Healthy Heart',
      excerpt: 'Learn about the best practices for keeping your heart healthy and strong through diet, exercise, and lifestyle changes.',
      content: 'Maintaining heart health is crucial for overall well-being. In this comprehensive guide, we explore ten evidence-based strategies to protect your cardiovascular system...',
      author: 'Dr. Michael Chen',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'cardiology',
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&h=250&fit=crop',
      tags: ['heart health', 'cardiovascular', 'prevention']
    },
    {
      id: 2,
      title: 'Childhood Nutrition: Building Healthy Habits Early',
      excerpt: 'Essential nutrition guidelines for growing children and adolescents to ensure proper development and lifelong health.',
      content: 'Proper nutrition during childhood sets the foundation for lifelong health. This article covers age-appropriate dietary recommendations...',
      author: 'Dr. Emily Rodriguez',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'pediatrics',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop',
      tags: ['nutrition', 'children', 'healthy eating']
    },
    {
      id: 3,
      title: 'Understanding Mental Health: Breaking the Stigma',
      excerpt: 'A comprehensive look at mental health awareness, common conditions, and the importance of seeking help when needed.',
      content: 'Mental health is just as important as physical health. In this article, we discuss common mental health conditions and treatment options...',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-08',
      readTime: '8 min read',
      category: 'mental-health',
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&h=250&fit=crop',
      tags: ['mental health', 'awareness', 'therapy']
    },
    {
      id: 4,
      title: 'The Importance of Regular Dental Check-ups',
      excerpt: 'Why preventive dental care is essential for your overall health and how to maintain good oral hygiene.',
      content: 'Regular dental visits are about more than just clean teeth - they\'re crucial for detecting potential health issues early...',
      author: 'Dr. Mark Thompson',
      date: '2024-01-05',
      readTime: '4 min read',
      category: 'dental',
      image: 'https://images.unsplash.com/photo-1600950339323-ccc937ba6698?w=400&h=250&fit=crop',
      tags: ['dental care', 'prevention', 'oral hygiene']
    },
    {
      id: 5,
      title: 'Summer Safety: Protecting Your Family from Heat',
      excerpt: 'Essential tips for staying safe and healthy during the hot summer months, especially important in Marrakesh.',
      content: 'As temperatures rise, it\'s crucial to take precautions to protect yourself and your family from heat-related illnesses...',
      author: 'Dr. Sarah Johnson',
      date: '2024-01-03',
      readTime: '6 min read',
      category: 'general',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop',
      tags: ['summer safety', 'heat protection', 'health tips']
    },
    {
      id: 6,
      title: 'Exercise After 50: Staying Active and Healthy',
      excerpt: 'Safe and effective exercise strategies for adults over 50 to maintain strength, flexibility, and cardiovascular health.',
      content: 'Staying active becomes increasingly important as we age. Here\'s how to exercise safely and effectively after 50...',
      author: 'Dr. Michael Chen',
      date: '2024-01-01',
      readTime: '7 min read',
      category: 'general',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
      tags: ['exercise', 'senior health', 'fitness']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Articles', icon: faBookMedical },
    { id: 'cardiology', name: 'Cardiology', icon: faHeartbeat },
    { id: 'pediatrics', name: 'Pediatrics', icon: faBaby },
    { id: 'mental-health', name: 'Mental Health', icon: faBrain },
    { id: 'dental', name: 'Dental', icon: faTooth },
    { id: 'general', name: 'General', icon: faBookMedical },
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPosts(samplePosts);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FontAwesomeIcon icon={faBookMedical} className="text-6xl text-blue-600 animate-spin mb-4" />
          <p className="text-xl text-gray-600">Loading health articles...</p>
        </div>
      </div>
    );
  }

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Health & Wellness Blog</h1>
            <p className="text-xl text-blue-100 max-w-3xl">
              Stay informed with our latest health articles, medical insights, and wellness tips 
              from our experienced healthcare professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Search Bar */}
            <div className="relative">
              <FontAwesomeIcon 
                icon={faSearch} 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-gray-700 font-medium mr-2">Category:</span>
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FontAwesomeIcon icon={category.icon} className="text-xs" />
                  <span>{category.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length > 0 ? (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.id}
                  variants={itemVariants}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                >
                  {/* Article Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                        {categories.find(c => c.id === post.category)?.name || post.category}
                      </span>
                    </div>
                  </div>

                  {/* Article Content */}
                  <div className="p-6">
                    {/* Meta Information */}
                    <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faUser} className="mr-1" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center">
                        <FontAwesomeIcon icon={faCalendar} className="mr-1" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="flex items-center text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full"
                        >
                          <FontAwesomeIcon icon={faTag} className="mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Read Time and Link */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <FontAwesomeIcon icon={faClock} className="mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                      
                      <Link
                        to={`/blog/${post.id}`}
                        className="text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 flex items-center group"
                      >
                        Read More
                        <FontAwesomeIcon 
                          icon={faCalendar} 
                          className="ml-2 transform transition-transform duration-200 group-hover:translate-x-1" 
                        />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <FontAwesomeIcon icon={faBookMedical} className="text-6xl text-gray-300 mb-4" />
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">
                No articles found
              </h3>
              <p className="text-gray-500 mb-4">
                Try adjusting your search terms or select a different category.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <FontAwesomeIcon icon={faBookMedical} className="text-5xl mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Stay Updated with Health Tips
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter for the latest health articles, medical insights, and wellness tips delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </motion.div>
      </section>

      {/* WhatsApp Chat */}
      <WhatsAppChat />
    </div>
  );
};

export default Blog;