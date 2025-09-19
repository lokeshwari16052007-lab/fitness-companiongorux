import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Jessica Martinez',
      age: 28,
      program: 'Fat Burn Program',
      rating: 5,
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: "I've lost 25 pounds in 3 months with CoreX! The trainers are amazing and the nutrition plan is so easy to follow. I finally found a program that works!",
      results: 'Lost 25 lbs in 3 months'
    },
    {
      name: 'Michael Chen',
      age: 35,
      program: 'Strength Training',
      rating: 5,
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: "Best investment I've made for my health. The personalized approach and expert guidance helped me build muscle and strength I never thought possible.",
      results: 'Gained 15 lbs of muscle'
    },
    {
      name: 'Sarah Thompson',
      age: 42,
      program: 'Functional Movement',
      rating: 5,
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: "After years of back pain, CoreX's functional movement program has completely transformed my life. I feel stronger and more flexible than ever!",
      results: 'Eliminated chronic pain'
    },
    {
      name: 'David Rodriguez',
      age: 31,
      program: 'Athletic Performance',
      rating: 5,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: "The athletic performance program took my training to the next level. I'm running faster, lifting heavier, and feeling more confident in my abilities.",
      results: 'Improved performance by 40%'
    },
    {
      name: 'Emily Johnson',
      age: 26,
      program: 'Yoga & Flexibility',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: "Emma's yoga classes are incredible. I've gained so much flexibility and mental clarity. The mindfulness aspect has really helped with my stress levels.",
      results: 'Reduced stress by 60%'
    },
    {
      name: 'James Wilson',
      age: 29,
      program: 'HIIT Training',
      rating: 5,
      image: 'https://images.pexels.com/photos/428364/pexels-photo-428364.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: "High-intensity training with Mike is exactly what I needed. The workouts are challenging but fun, and I've seen incredible results in just 2 months.",
      results: 'Lost 18 lbs in 2 months'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Success <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Stories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real transformations from real people who achieved their fitness goals with CoreX Fitness
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="w-8 h-8 text-emerald-400" />
              </div>

              {/* Quote */}
              <p className="text-gray-300 leading-relaxed mb-6 text-sm">"{testimonial.quote}"</p>

              {/* User Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-white font-semibold">{testimonial.name}, {testimonial.age}</h4>
                  <p className="text-emerald-400 text-sm">{testimonial.program}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mt-4 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Results */}
              <div className="bg-emerald-400/10 border border-emerald-400/20 rounded-lg p-3">
                <span className="text-emerald-400 text-sm font-semibold">Result: </span>
                <span className="text-white text-sm">{testimonial.results}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Stats */}
        <div className="mt-16 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-emerald-400 mb-2">50,000+</div>
              <div className="text-gray-300">Happy Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">98%</div>
              <div className="text-gray-300">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">4.9★</div>
              <div className="text-gray-300">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-pink-400 mb-2">2M+</div>
              <div className="text-gray-300">Workouts Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};