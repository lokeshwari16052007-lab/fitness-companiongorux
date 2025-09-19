import React from 'react';
import { Flame, Zap, Heart, Target } from 'lucide-react';

export const Programs: React.FC = () => {
  const programs = [
    {
      icon: Flame,
      title: 'Fat Burn',
      description: 'High-intensity workouts designed to torch calories and melt away fat',
      duration: '4-6 weeks',
      level: 'Beginner to Advanced',
      image: 'https://images.pexels.com/photos/416754/pexels-photo-416754.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      color: 'from-red-400 to-orange-500'
    },
    {
      icon: Zap,
      title: 'Strength & Power',
      description: 'Build lean muscle and increase your overall strength with progressive training',
      duration: '8-12 weeks',
      level: 'Intermediate to Advanced',
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      color: 'from-emerald-400 to-blue-500'
    },
    {
      icon: Heart,
      title: 'Cardio Endurance',
      description: 'Improve your cardiovascular health and stamina with dynamic cardio sessions',
      duration: '6-8 weeks',
      level: 'All Levels',
      image: 'https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      color: 'from-pink-400 to-purple-500'
    },
    {
      icon: Target,
      title: 'Functional Movement',
      description: 'Enhance mobility, flexibility, and functional strength for daily activities',
      duration: '4-6 weeks',
      level: 'All Levels',
      image: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      color: 'from-cyan-400 to-blue-500'
    }
  ];

  return (
    <section id="programs" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Workout <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Programs</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose from our scientifically designed workout programs tailored to your fitness goals and experience level
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => {
            const IconComponent = program.icon;
            return (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-r ${program.color} rounded-full flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">{program.title}</h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">{program.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Duration:</span>
                      <span className="text-white">{program.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Level:</span>
                      <span className="text-white">{program.level}</span>
                    </div>
                  </div>

                  <button className={`w-full bg-gradient-to-r ${program.color} hover:shadow-lg text-white py-3 rounded-lg transition-all duration-300 transform hover:scale-105`}>
                    Start Program
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-500 hover:to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
            View All Programs
          </button>
        </div>
      </div>
    </section>
  );
};