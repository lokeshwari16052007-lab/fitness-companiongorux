import React from 'react';
import { Apple, Utensils, TrendingUp, Clock } from 'lucide-react';

export const Nutrition: React.FC = () => {
  const plans = [
    {
      title: 'Weight Loss',
      description: 'Calorie-controlled meal plans designed to help you lose weight safely and sustainably',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop',
      features: ['1200-1500 calories/day', 'High protein meals', 'Healthy snack options', 'Weekly meal prep guides'],
      color: 'from-red-400 to-pink-500'
    },
    {
      title: 'Muscle Building',
      description: 'High-protein nutrition plans optimized for muscle growth and recovery',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop',
      features: ['2000-2800 calories/day', 'Protein-rich recipes', 'Pre/post workout meals', 'Supplement guidance'],
      color: 'from-emerald-400 to-blue-500'
    },
    {
      title: 'Athletic Performance',
      description: 'Strategic nutrition for athletes and serious fitness enthusiasts',
      image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop',
      features: ['Performance optimization', 'Energy timing strategies', 'Recovery nutrition', 'Hydration protocols'],
      color: 'from-purple-400 to-indigo-500'
    }
  ];

  const stats = [
    { icon: Apple, value: '500+', label: 'Healthy Recipes' },
    { icon: Utensils, value: '50+', label: 'Meal Plans' },
    { icon: TrendingUp, value: '95%', label: 'Success Rate' },
    { icon: Clock, value: '24/7', label: 'Support' }
  ];

  return (
    <section id="nutrition" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nutrition <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Plans</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Fuel your body with scientifically designed meal plans created by certified nutritionists
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                  <IconComponent className="w-8 h-8 text-emerald-400 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={plan.image}
                  alt={plan.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{plan.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{plan.description}</p>
                
                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full bg-gradient-to-r ${plan.color} hover:shadow-lg text-white py-3 rounded-lg transition-all duration-300 transform hover:scale-105`}>
                  Choose Plan
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sample Meal Card */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Sample Meal Plan</h3>
              <div className="space-y-4">
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-emerald-400 font-semibold mb-2">Breakfast</h4>
                  <p className="text-white">Greek yogurt with berries, granola, and honey</p>
                  <span className="text-gray-400 text-sm">320 calories | 25g protein</span>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-emerald-400 font-semibold mb-2">Lunch</h4>
                  <p className="text-white">Grilled chicken salad with quinoa and vegetables</p>
                  <span className="text-gray-400 text-sm">450 calories | 35g protein</span>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <h4 className="text-emerald-400 font-semibold mb-2">Dinner</h4>
                  <p className="text-white">Salmon with sweet potato and steamed broccoli</p>
                  <span className="text-gray-400 text-sm">520 calories | 40g protein</span>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=600&h=500&fit=crop"
                alt="Healthy Meal"
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};