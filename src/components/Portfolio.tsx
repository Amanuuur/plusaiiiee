import React, { useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'FinTech Dashboard',
      category: 'web',
      image: 'https://images.pexels.com/photos/7947938/pexels-photo-7947938.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Advanced analytics dashboard for financial institutions with real-time data visualization.',
      technologies: ['React', 'D3.js', 'Node.js', 'MongoDB'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      category: 'web',
      image: 'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
      description: 'Full-stack e-commerce solution with advanced product filtering and payment integration.',
      technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      title: 'Fitness Tracking App',
      category: 'mobile',
      image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Cross-platform mobile app for fitness tracking with social features and AI coaching.',
      technologies: ['React Native', 'Firebase', 'TensorFlow', 'Redux'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 4,
      title: 'Corporate Rebrand',
      category: 'branding',
      image: 'https://images.pexels.com/photos/7947688/pexels-photo-7947688.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete brand identity redesign for a Fortune 500 technology company.',
      technologies: ['Adobe Suite', 'Figma', 'Brand Strategy', '3D Modeling'],
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 5,
      title: 'SaaS Marketing Site',
      category: 'web',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'High-conversion marketing website with interactive demos and dynamic content.',
      technologies: ['Vue.js', 'Nuxt', 'Strapi', 'Lottie'],
      color: 'from-teal-500 to-cyan-500'
    },
    {
      id: 6,
      title: 'Travel Companion App',
      category: 'mobile',
      image: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'AI-powered travel planning app with personalized recommendations and offline maps.',
      technologies: ['Flutter', 'Google Maps', 'ML Kit', 'Cloud Functions'],
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'branding', label: 'Brand Design' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-bl from-pink-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Featured
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore our latest work showcasing innovative solutions, stunning designs, and cutting-edge technology implementations.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 fade-in-section">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-600 border-transparent text-white shadow-lg shadow-purple-500/25 scale-105'
                  : 'border-white/20 text-gray-300 hover:border-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative fade-in-section cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Card */}
              <div className="relative h-full rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-4 overflow-hidden">
                {/* Project Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button className="p-3 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white/30 transition-colors duration-300 transform hover:scale-110">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white/30 transition-colors duration-300 transform hover:scale-110">
                      <Github className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 bg-gradient-to-r ${project.color} rounded-full text-white text-xs font-medium opacity-90`}>
                      {project.category.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-500 group-hover:bg-clip-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-400 group-hover:text-gray-300 group-hover:border-white/20 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Project Link */}
                  <div className="flex items-center text-sm font-medium text-gray-500 group-hover:text-white transition-all duration-300">
                    <span className="mr-2">View Project</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} style={{ padding: '1px' }}>
                  <div className="w-full h-full bg-gray-900/90 rounded-2xl"></div>
                </div>

                {/* Bottom Glow */}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r ${project.color} rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-500 blur-sm`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 fade-in-section">
          <button className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
            View All Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;