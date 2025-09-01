import React from 'react';
import { Home, Scissors, Coffee, Utensils, Sparkles, Palette, Dumbbell, ShoppingBag } from 'lucide-react';

const Industries = () => {
  const industries = [
    {
      icon: Home,
      title: 'Real Estate',
      description: 'Lead qualification, property inquiries, and appointment scheduling'
    },
    {
      icon: Scissors,
      title: 'Barber Shops',
      description: 'Booking management, customer reminders, and service inquiries'
    },
    {
      icon: Coffee,
      title: 'Pubs & Bars',
      description: 'Reservation handling, event bookings, and customer support'
    },
    {
      icon: Utensils,
      title: 'Restaurants',
      description: 'Table reservations, order taking, and delivery coordination'
    },
    {
      icon: Sparkles,
      title: 'Spas & Salons',
      description: 'Appointment booking, service information, and client management'
    },
    {
      icon: Palette,
      title: 'Tattoo Studios',
      description: 'Consultation booking, design inquiries, and aftercare support'
    },
    {
      icon: Dumbbell,
      title: 'Gyms & Fitness Centers',
      description: 'Membership inquiries, class bookings, and trainer scheduling'
    },
    {
      icon: ShoppingBag,
      title: 'Local Shops & Cafés',
      description: 'Product inquiries, order management, and customer service'
    }
  ];

  return (
    <section id="industries" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Industries We Serve
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our AI automation solutions are tailored for service-based businesses across various industries.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-white border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 transform hover:scale-105 fade-in-section"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-green-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  <industry.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                {industry.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 fade-in-section">
          <p className="text-lg text-gray-600 mb-6">
            Don't see your industry? We create custom solutions for any business.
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
            Discuss Your Business
          </button>
        </div>
      </div>
    </section>
  );
};

export default Industries;