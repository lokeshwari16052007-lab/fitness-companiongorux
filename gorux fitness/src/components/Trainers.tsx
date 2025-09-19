import React from 'react';
import { Star, Award, Users, Calendar } from 'lucide-react';

export const Trainers: React.FC = () => {
  const trainers = [
    {
      name: 'Sarah Johnson',
      specialty: 'Strength & Conditioning',
      experience: '8 years',
      rating: 4.9,
      clients: 250,
      image: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      certifications: ['NASM-CPT', 'FMS', 'Olympic Lifting'],
      bio: 'Former Olympic athlete turned trainer, specializing in strength training and athletic performance.'
    },
    {
      name: 'Mike Rodriguez',
      specialty: 'HIIT & Cardio',
      experience: '6 years',
      rating: 4.8,
      clients: 180,
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      certifications: ['ACSM-CPT', 'TRX', 'Kettlebell'],
      bio: 'High-energy trainer focused on helping clients achieve their fitness goals through dynamic workouts.'
    },
    {
      name: 'Emma Chen',
      specialty: 'Yoga & Flexibility',
      experience: '10 years',
      rating: 5.0,
      clients: 320,
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      certifications: ['RYT-500', 'Pilates', 'Meditation'],
      bio: 'Mindful movement expert combining traditional yoga with modern flexibility training methods.'
    },
    {
      name: 'David Thompson',
      specialty: 'Bodybuilding & Nutrition',
      experience: '12 years',
      rating: 4.9,
      clients: 290,
      image: 'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
      certifications: ['IFBB Pro', 'Precision Nutrition', 'NSCA'],
      bio: 'Professional bodybuilder and nutrition expert helping clients transform their physiques.'
    }
  ];

  return (
    <section id="trainers" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Expert <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Trainers</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Train with certified professionals who are passionate about helping you achieve your fitness goals
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-white text-sm font-semibold">{trainer.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{trainer.name}</h3>
                <p className="text-emerald-400 font-semibold mb-3">{trainer.specialty}</p>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{trainer.bio}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span className="text-white text-sm">{trainer.experience}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="text-white text-sm">{trainer.clients}+ clients</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-1">
                    {trainer.certifications.map((cert, certIndex) => (
                      <span
                        key={certIndex}
                        className="bg-emerald-400/20 text-emerald-400 text-xs px-2 py-1 rounded-full"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Book Session Button */}
                <button className="w-full bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-500 hover:to-blue-600 text-white py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Book Session</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-500 hover:to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
            View All Trainers
          </button>
        </div>
      </div>
    </section>
  );
};