import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'CEO, TechFlow',
      company: 'Fortune 500 Company',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'NEXUS transformed our entire digital presence. Their innovative approach and attention to detail exceeded all expectations. The ROI was immediate and substantial.',
      rating: 5,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      role: 'Founder & CTO',
      company: 'StartupLabs',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'The team at NEXUS doesn\'t just deliver projects—they deliver results. Our conversion rate increased by 340% within the first month of launch.',
      rating: 5,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      name: 'Elena Vasquez',
      role: 'Marketing Director',
      company: 'Global Brands Inc.',
      image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'Working with NEXUS was like having a crystal ball for our digital strategy. They anticipated market trends and positioned us perfectly for growth.',
      rating: 5,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Product Manager',
      company: 'InnovateTech',
      image: 'https://images.pexels.com/photos/1845534/pexels-photo-1845534.jpeg?auto=compress&cs=tinysrgb&w=200',
      content: 'The level of creativity and technical expertise NEXUS brings is unmatched. They turned our vision into a digital masterpiece that users absolutely love.',
      rating: 5,
      color: 'from-orange-500 to-red-500'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
  };

  const goToPrev = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-pink-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Client
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Success Stories
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Hear from the industry leaders who've experienced the NEXUS difference.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative fade-in-section">
          <div className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 p-8 lg:p-16">
                  <div className="max-w-4xl mx-auto text-center">
                    {/* Quote Icon */}
                    <div className="mb-8">
                      <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${testimonial.color} rounded-full`}>
                        <Quote className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex justify-center gap-1 mb-8">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    {/* Testimonial Content */}
                    <blockquote className="text-2xl lg:text-3xl font-medium text-white leading-relaxed mb-12">
                      "{testimonial.content}"
                    </blockquote>

                    {/* Author Info */}
                    <div className="flex items-center justify-center gap-6">
                      <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-r ${testimonial.color} rounded-full blur-lg opacity-60`}></div>
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="relative w-16 h-16 rounded-full object-cover border-2 border-white/20"
                        />
                      </div>
                      <div className="text-left">
                        <div className="text-xl font-semibold text-white">{testimonial.name}</div>
                        <div className="text-gray-400">{testimonial.role}</div>
                        <div className={`text-sm bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent font-medium`}>
                          {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={goToPrev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-300 group"
            >
              <ChevronLeft className="w-6 h-6 mx-auto group-hover:-translate-x-0.5 transition-transform duration-300" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-300 group"
            >
              <ChevronRight className="w-6 h-6 mx-auto group-hover:translate-x-0.5 transition-transform duration-300" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 scale-125'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 fade-in-section">
          {[
            { number: '98%', label: 'Client Satisfaction Rate', color: 'from-green-500 to-emerald-500' },
            { number: '250%', label: 'Average ROI Increase', color: 'from-blue-500 to-cyan-500' },
            { number: '24/7', label: 'Dedicated Support', color: 'from-purple-500 to-pink-500' }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`text-4xl lg:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-gray-300 group-hover:text-white transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;