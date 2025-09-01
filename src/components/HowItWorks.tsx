import React from 'react';
import { Search, Settings, Rocket, TrendingUp, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Choose Your Business Type',
      description: 'Tell us about your business and specific needs. We analyze your current processes and identify automation opportunities.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: '02',
      icon: Settings,
      title: 'Select the AI Service You Need',
      description: 'Pick from our range of AI solutions or let us recommend the best combination for your business goals.',
      color: 'from-green-500 to-green-600'
    },
    {
      number: '03',
      icon: Rocket,
      title: 'Our Team Sets Up Your AI System',
      description: 'We handle the complete setup, integration, and testing. Your AI system is ready to work in just days.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      number: '04',
      icon: TrendingUp,
      title: 'Start Automating & Growing',
      description: 'Watch your business scale as AI handles routine tasks, captures more leads, and improves customer experience.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our streamlined process gets your AI automation up and running quickly with minimal disruption to your business.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-green-200 to-purple-200 transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative fade-in-section"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Step Card */}
                <div className="group relative p-8 rounded-xl bg-white border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-8">
                    <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {step.number}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="mt-4 mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-xl group-hover:bg-gray-200 transition-colors duration-300">
                      <step.icon className="w-8 h-8 text-gray-600 group-hover:text-gray-800 transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Hover Effect */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                </div>

                {/* Arrow for larger screens */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 fade-in-section">
          <div className="max-w-2xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-green-50 border border-blue-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Get Started?</h3>
            <p className="text-gray-600 mb-6">
              Join hundreds of businesses already using AI to automate their operations and accelerate growth.
            </p>
            <button 
              onClick={() => {
                const contactElement = document.querySelector('#contact');
                if (contactElement) {
                  contactElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Start Your AI Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;