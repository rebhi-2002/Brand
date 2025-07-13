import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Server, Database, Cloud, Wrench } from 'lucide-react';

const ToolboxPage = () => {
  const categories = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'Modern frameworks and libraries for building exceptional user interfaces',
      tools: [
        { name: 'React', level: 95, description: 'Component-based UI library' },
        { name: 'Next.js', level: 92, description: 'Full-stack React framework' },
        { name: 'TypeScript', level: 90, description: 'Type-safe JavaScript' },
        { name: 'Vue.js', level: 85, description: 'Progressive JavaScript framework' },
        { name: 'Svelte', level: 80, description: 'Compile-time optimized framework' },
        { name: 'React Native', level: 88, description: 'Cross-platform mobile development' }
      ]
    },
    {
      icon: Palette,
      title: 'Design & Styling',
      description: 'Tools for creating beautiful, responsive, and accessible interfaces',
      tools: [
        { name: 'Tailwind CSS', level: 95, description: 'Utility-first CSS framework' },
        { name: 'Figma', level: 90, description: 'Collaborative design tool' },
        { name: 'Framer Motion', level: 88, description: 'React animation library' },
        { name: 'SCSS/Sass', level: 92, description: 'CSS preprocessor' },
        { name: 'Adobe XD', level: 85, description: 'UI/UX design platform' },
        { name: 'Styled Components', level: 87, description: 'CSS-in-JS library' }
      ]
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Server-side technologies for robust and scalable applications',
      tools: [
        { name: 'Node.js', level: 93, description: 'JavaScript runtime environment' },
        { name: 'Express.js', level: 90, description: 'Web application framework' },
        { name: 'Python', level: 85, description: 'Versatile programming language' },
        { name: 'GraphQL', level: 88, description: 'Query language for APIs' },
        { name: 'REST APIs', level: 95, description: 'RESTful web services' },
        { name: 'Microservices', level: 82, description: 'Distributed system architecture' }
      ]
    },
    {
      icon: Database,
      title: 'Databases & Storage',
      description: 'Data storage solutions for different application needs',
      tools: [
        { name: 'PostgreSQL', level: 88, description: 'Relational database system' },
        { name: 'MongoDB', level: 85, description: 'NoSQL document database' },
        { name: 'Redis', level: 80, description: 'In-memory data structure store' },
        { name: 'MySQL', level: 82, description: 'Open-source relational database' },
        { name: 'Firebase', level: 87, description: 'Backend-as-a-Service platform' },
        { name: 'Supabase', level: 90, description: 'Open-source Firebase alternative' }
      ]
    },
    {
      icon: Cloud,
      title: 'DevOps & Deployment',
      description: 'Tools for deployment, monitoring, and maintaining applications',
      tools: [
        { name: 'AWS', level: 85, description: 'Cloud computing platform' },
        { name: 'Vercel', level: 92, description: 'Frontend deployment platform' },
        { name: 'Docker', level: 80, description: 'Containerization platform' },
        { name: 'Netlify', level: 88, description: 'JAMstack deployment platform' },
        { name: 'GitHub Actions', level: 85, description: 'CI/CD automation' },
        { name: 'DigitalOcean', level: 82, description: 'Cloud infrastructure provider' }
      ]
    },
    {
      icon: Wrench,
      title: 'Tools & Productivity',
      description: 'Development tools and utilities for efficient workflow',
      tools: [
        { name: 'VS Code', level: 95, description: 'Code editor' },
        { name: 'Git', level: 93, description: 'Version control system' },
        { name: 'Webpack', level: 85, description: 'Module bundler' },
        { name: 'Vite', level: 90, description: 'Build tool' },
        { name: 'Jest', level: 88, description: 'JavaScript testing framework' },
        { name: 'Postman', level: 87, description: 'API development environment' }
      ]
    }
  ];

  const workflow = [
    {
      step: '01',
      title: 'Planning & Research',
      tools: ['Figma', 'Notion', 'Miro'],
      description: 'Understanding requirements, user research, and creating wireframes'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      tools: ['Figma', 'Adobe XD', 'Framer'],
      description: 'Creating high-fidelity designs and interactive prototypes'
    },
    {
      step: '03',
      title: 'Development Setup',
      tools: ['VS Code', 'Git', 'Next.js'],
      description: 'Setting up development environment and project structure'
    },
    {
      step: '04',
      title: 'Frontend Development',
      tools: ['React', 'TypeScript', 'Tailwind CSS'],
      description: 'Building responsive and interactive user interfaces'
    },
    {
      step: '05',
      title: 'Backend Integration',
      tools: ['Node.js', 'PostgreSQL', 'GraphQL'],
      description: 'Implementing server-side logic and database integration'
    },
    {
      step: '06',
      title: 'Testing & Optimization',
      tools: ['Jest', 'Lighthouse', 'WebPageTest'],
      description: 'Comprehensive testing and performance optimization'
    },
    {
      step: '07',
      title: 'Deployment & Monitoring',
      tools: ['Vercel', 'AWS', 'Analytics'],
      description: 'Production deployment and continuous monitoring'
    }
  ];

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
              My Digital <span className="text-blue-500">Toolbox</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              A comprehensive collection of modern tools, technologies, and frameworks 
              I use to create exceptional digital experiences.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tools Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {categories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              >
                <div className="text-center mb-12">
                  <div className="flex justify-center mb-4">
                    <category.icon className="h-12 w-12 text-blue-500" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{category.title}</h2>
                  <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.tools.map((tool, toolIndex) => (
                    <motion.div
                      key={toolIndex}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: toolIndex * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors duration-200">
                          {tool.name}
                        </h3>
                        <span className="text-blue-500 font-semibold">{tool.level}%</span>
                      </div>
                      
                      <p className="text-gray-400 mb-4 text-sm">{tool.description}</p>
                      
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${tool.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">My Development Workflow</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              How I combine these tools to deliver exceptional results from concept to deployment
            </p>
          </motion.div>

          <div className="space-y-8">
            {workflow.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex items-center ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
              >
                <div className="flex-1 bg-gray-800/50 p-8 rounded-xl border border-gray-700">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl font-bold text-blue-500 mr-4">{phase.step}</span>
                    <h3 className="text-2xl font-bold">{phase.title}</h3>
                  </div>
                  <p className="text-gray-400 mb-4">{phase.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">By the Numbers</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              My experience with the tools and technologies that power modern web development
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Technologies Mastered' },
              { number: '6+', label: 'Years Experience' },
              { number: '100+', label: 'Projects Completed' },
              { number: '24/7', label: 'Learning New Tech' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center p-8 bg-gray-800/50 rounded-xl border border-gray-700"
              >
                <div className="text-4xl font-bold text-blue-500 mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-12 rounded-2xl border border-gray-700"
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Build Something Amazing?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's combine the right tools and technologies to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
              >
                Start Your Project
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-200"
              >
                View My Work
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default ToolboxPage;