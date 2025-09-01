import React from 'react';
import { Target, Users, Zap, Shield } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Target,
      title: 'Targeted Solutions',
      description: 'Custom AI systems designed specifically for your business needs and industry.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Experienced AI specialists and automation experts dedicated to your success.'
    },
    {
      icon: Zap,
      title: 'Fast Implementation',
      description: 'Quick setup and deployment to get your AI systems running in days, not months.'
    },
    {
      icon: Shield,
      title: 'Reliable Support',
      description: '24/7 monitoring and support to ensure your AI systems run smoothly.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Who We Are
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed">
              We are an AI Automation Agency dedicated to helping small and medium businesses like real estate agencies, salons, gyms, shops, and service providers scale with AI-powered solutions. We provide custom AI chat, call, and lead-generation systems tailored to your business.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-6 rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105 fade-in-section"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center fade-in-section">
          <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-green-50 border border-blue-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              To democratize AI technology and make it accessible to every business, regardless of size or technical expertise. We believe every business deserves the competitive advantage that AI automation provides.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;