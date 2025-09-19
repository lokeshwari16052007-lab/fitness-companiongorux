import React from 'react';
import { Check, Zap, Crown, Star } from 'lucide-react';

export const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Basic',
      icon: Zap,
      price: 29,
      period: 'month',
      description: 'Perfect for fitness beginners',
      features: [
        'Access to basic workout programs',
        'Nutrition guidelines',
        'Community support',
        'Progress tracking',
        'Mobile app access',
        '24/7 customer support'
      ],
      color: 'from-blue-400 to-purple-500',
      popular: false
    },
    {
      name: 'Pro',
      icon: Star,
      price: 59,
      period: 'month',
      description: 'Most popular choice for serious fitness enthusiasts',
      features: [
        'All Basic features',
        'Access to all workout programs',
        'Personalized meal plans',
        'Video consultations with trainers',
        'Advanced progress analytics',
        'Supplement recommendations',
        'Priority customer support'
      ],
      color: 'from-emerald-400 to-blue-500',
      popular: true
    },
    {
      name: 'Elite',
      icon: Crown,
      price: 99,
      period: 'month',
      description: 'Ultimate fitness transformation experience',
      features: [
        'All Pro features',
        '1-on-1 personal training sessions',
        'Custom nutrition coaching',
        'Weekly check-ins with nutritionist',
        'Body composition analysis',
        'Exclusive workout programs',
        'Unlimited trainer consultations',
        'VIP community access'
      ],
      color: 'from-purple-400 to-pink-500',
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Plan</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Start your fitness journey with a plan that fits your goals and budget
          </p>
          
          {/* Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className="text-gray-300">Monthly</span>
            <div className="relative">
              <input type="checkbox" className="sr-only" />
              <div className="w-14 h-8 bg-white/10 rounded-full border border-white/20 relative">
                <div className="w-6 h-6 bg-emerald-400 rounded-full absolute top-1 left-1 transition-transform"></div>
              </div>
            </div>
            <span className="text-gray-300">Yearly <span className="text-emerald-400 text-sm">(Save 20%)</span></span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <div
                key={index}
                className={`relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                  plan.popular ? 'ring-2 ring-emerald-400' : ''
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-emerald-400 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-300 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center mb-2">
                    <span className="text-4xl font-bold text-white">${plan.price}</span>
                    <span className="text-gray-300 ml-2">/{plan.period}</span>
                  </div>
                  <p className="text-emerald-400 text-sm">First month 50% off</p>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className={`w-full bg-gradient-to-r ${plan.color} hover:shadow-lg text-white py-4 rounded-lg transition-all duration-300 transform hover:scale-105 font-semibold`}>
                  {plan.popular ? 'Start Free Trial' : 'Get Started'}
                </button>

                {/* Guarantee */}
                <p className="text-center text-gray-400 text-xs mt-4">30-day money-back guarantee</p>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <p className="text-gray-300 mb-4">All plans include a 7-day free trial. No commitment, cancel anytime.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-300">No hidden fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-300">Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-300">30-day guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};