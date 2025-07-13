import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, BookOpen, TrendingUp } from 'lucide-react';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'React', 'Performance', 'Design', 'JavaScript', 'Best Practices'];

  const articles = [
    {
      id: 1,
      title: 'Mastering React Performance: Complete Guide 2024',
      excerpt: 'Learn advanced techniques to optimize your React applications for maximum performance and user experience.',
      content: 'Deep dive into React performance optimization techniques...',
      category: 'React',
      readTime: '8 min',
      publishDate: '2024-12-15',
      image: 'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true,
      tags: ['React', 'Performance', 'Optimization']
    },
    {
      id: 2,
      title: 'Building Accessible Web Applications',
      excerpt: 'A comprehensive guide to creating inclusive web experiences that work for everyone.',
      content: 'Accessibility is not just a checkbox...',
      category: 'Best Practices',
      readTime: '6 min',
      publishDate: '2024-12-10',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
      tags: ['Accessibility', 'UX', 'Web Standards']
    },
    {
      id: 3,
      title: 'Modern CSS Grid Layouts: Beyond the Basics',
      excerpt: 'Explore advanced CSS Grid techniques to create complex, responsive layouts with ease.',
      content: 'CSS Grid has revolutionized web layout...',
      category: 'Design',
      readTime: '10 min',
      publishDate: '2024-12-05',
      image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
      tags: ['CSS', 'Grid', 'Responsive Design']
    },
    {
      id: 4,
      title: 'JavaScript ES2024: New Features You Should Know',
      excerpt: 'Discover the latest JavaScript features and how they can improve your development workflow.',
      content: 'JavaScript continues to evolve...',
      category: 'JavaScript',
      readTime: '7 min',
      publishDate: '2024-11-28',
      image: 'https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
      tags: ['JavaScript', 'ES2024', 'New Features']
    },
    {
      id: 5,
      title: 'Core Web Vitals: Measuring What Matters',
      excerpt: 'Understanding and optimizing Core Web Vitals for better user experience and SEO.',
      content: 'Core Web Vitals have become crucial...',
      category: 'Performance',
      readTime: '9 min',
      publishDate: '2024-11-20',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
      tags: ['Performance', 'SEO', 'Web Vitals']
    },
    {
      id: 6,
      title: 'State Management in React: Redux vs Zustand',
      excerpt: 'Comparing popular state management solutions and when to use each one.',
      content: 'State management is crucial for complex applications...',
      category: 'React',
      readTime: '12 min',
      publishDate: '2024-11-15',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: false,
      tags: ['React', 'Redux', 'Zustand', 'State Management']
    }
  ];

  const recommendedReads = [
    {
      title: 'The Lean Startup',
      author: 'Eric Ries',
      description: 'Essential reading for founders building products',
      link: '#'
    },
    {
      title: 'Don\'t Make Me Think',
      author: 'Steve Krug',
      description: 'Timeless principles of intuitive web design',
      link: '#'
    },
    {
      title: 'Clean Code',
      author: 'Robert Martin',
      description: 'Writing maintainable and readable code',
      link: '#'
    },
    {
      title: 'Hooked',
      author: 'Nir Eyal',
      description: 'Building habit-forming products',
      link: '#'
    }
  ];

  const filteredArticles = activeCategory === 'All' 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  const featuredArticle = articles.find(article => article.featured);

  return (
    <motion.div
      initial="initial"
      animate="animate"
      className="pt-24 pb-20"
    >
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Insights & <span className="text-blue-500">Knowledge</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Deep dives into web development, performance optimization, and digital strategy. 
              Sharing what I've learned building exceptional digital experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-20 bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center text-sm text-gray-400 mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{new Date(featuredArticle.publishDate).toLocaleDateString()}</span>
                  <span className="mx-2">•</span>
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{featuredArticle.readTime} read</span>
                </div>
                
                <h2 className="text-3xl font-bold mb-4">{featuredArticle.title}</h2>
                <p className="text-xl text-gray-400 mb-6 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {featuredArticle.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition-colors duration-200"
                >
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Categories Filter */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles
              .filter(article => !article.featured)
              .map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 group cursor-pointer"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span className="bg-blue-600/80 text-white px-3 py-1 rounded-full text-sm">
                        {article.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-400 mb-3">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                      <span className="mx-2">•</span>
                      <Clock className="h-4 w-4 mr-2" />
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors duration-200">
                      {article.title}
                    </h3>
                    
                    <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {article.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-blue-600/20 text-blue-400 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="text-blue-400 hover:text-blue-300 font-medium text-sm flex items-center transition-colors duration-200">
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </section>

      {/* Recommended Reads */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-4">
              <BookOpen className="h-12 w-12 text-blue-500" />
            </div>
            <h2 className="text-4xl font-bold mb-6">Recommended Reads for Founders</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Essential books that have shaped my thinking about building successful digital products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedReads.map((book, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 text-center group cursor-pointer"
              >
                <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors duration-200">
                  {book.title}
                </h3>
                <p className="text-blue-400 text-sm mb-3">by {book.author}</p>
                <p className="text-gray-400 text-sm">{book.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-12 rounded-2xl border border-gray-700 text-center"
          >
            <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">Stay in the Loop</h2>
            <p className="text-xl text-gray-400 mb-8">
              Get the latest insights on web development, performance tips, and industry trends 
              delivered straight to your inbox. No spam, unsubscribe anytime.
            </p>
            
            <form className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Subscribe
                </motion.button>
              </div>
            </form>

            <div className="flex items-center justify-center mt-6 text-sm text-gray-500">
              <span>Join 500+ developers getting weekly insights</span>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default BlogPage;