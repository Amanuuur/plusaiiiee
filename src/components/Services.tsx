import React, { useState } from 'react';
import { MessageCircle, Phone, Calendar, Search, TrendingUp, ArrowRight } from 'lucide-react';

const Services = () => {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const services = [
    {
      icon: MessageCircle,
      title: 'AI Chatbot for Websites & WhatsApp',
      description: 'Intelligent chatbots that handle customer inquiries, book appointments, and qualify leads 24/7.',
      features: ['24/7 Customer Support', 'Lead Qualification', 'Appointment Booking', 'Multi-language Support'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Phone,
      title: 'AI Caller Agent (Virtual Phone Assistant)',
      description: 'AI-powered phone agents that make and receive calls, handle bookings, and follow up with leads.',
      features: ['Inbound Call Handling', 'Outbound Lead Calls', 'Appointment Scheduling', 'Call Analytics'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Calendar,
      title: 'AI Appointment Scheduler',
      description: 'Smart scheduling system that manages your calendar, sends reminders, and reduces no-shows.',
      features: ['Smart Calendar Management', 'Automated Reminders', 'Rescheduling Handling', 'Integration Ready'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Search,
      title: 'AI Lead Finder & Automation',
      description: 'Automated lead generation and nurturing system that finds and converts prospects.',
      features: ['Lead Discovery', 'Automated Outreach', 'Lead Scoring', 'CRM Integration'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: TrendingUp,
      title: 'AI Marketing Automation',
      description: 'Complete marketing automation suite powered by AI for maximum ROI and engagement.',
      features: ['Email Campaigns', 'Social Media Automation', 'Content Generation', 'Performance Analytics'],
      color: 'from-pink-500 to-pink-600'
    }
  ];

  const handleLearnMore = (serviceTitle: string) => {
    // Scroll to contact form and pre-fill service
    const contactElement = document.querySelector('#contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
      // Pre-fill the service dropdown
      setTimeout(() => {
        const serviceSelect = document.querySelector('#service') as HTMLSelectElement;
        if (serviceSelect) {
          serviceSelect.value = serviceTitle;
        }
      }, 500);
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Our AI Services
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive AI automation solutions designed to transform your business operations and accelerate growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative fade-in-section cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setSelectedService(index)}
              onMouseLeave={() => setSelectedService(null)}
            >
              {/* Service Card */}
              <div className="relative h-full p-8 rounded-xl bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                {/* Icon */}
                <div className="mb-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-500"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More Button */}
                <button
                  onClick={() => handleLearnMore(service.title)}
                  className="group/btn w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gradient-to-r hover:from-blue-600 hover:to-green-500 text-gray-700 hover:text-white rounded-lg font-medium transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>

                {/* Hover Effect */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 fade-in-section">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-xl bg-gray-100 hover:bg-gray-200 transition-all duration-300 cursor-pointer group">
            <span className="text-gray-700">
              Need a custom AI solution?
            </span>
            <button 
              onClick={() => {
                const contactElement = document.querySelector('#contact');
                if (contactElement) {
                  contactElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-lg text-sm font-medium group-hover:scale-105 transition-transform duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;