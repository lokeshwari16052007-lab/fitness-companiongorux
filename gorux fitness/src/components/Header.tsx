import React, { useState } from 'react';
import { Search, Menu, X, User } from 'lucide-react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/10 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-white font-bold text-2xl">CoreX Fitness</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#home" className="text-white hover:text-emerald-400 transition-colors duration-300">Home</a>
              <a href="#programs" className="text-white hover:text-emerald-400 transition-colors duration-300">Programs</a>
              <a href="#trainers" className="text-white hover:text-emerald-400 transition-colors duration-300">Trainers</a>
              <a href="#nutrition" className="text-white hover:text-emerald-400 transition-colors duration-300">Nutrition</a>
              <a href="#testimonials" className="text-white hover:text-emerald-400 transition-colors duration-300">Reviews</a>
              <a href="#pricing" className="text-white hover:text-emerald-400 transition-colors duration-300">Pricing</a>
            </nav>

            {/* Search & Login */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search workouts..."
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 pl-10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-400 w-64"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 w-4 h-4" />
              </div>
              <button
                onClick={() => setIsLoginOpen(true)}
                className="bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-500 hover:to-blue-600 text-white px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>Login</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black/90 backdrop-blur-md border-t border-white/10">
            <div className="container mx-auto px-6 py-6 space-y-4">
              <a href="#home" className="block text-white hover:text-emerald-400 transition-colors">Home</a>
              <a href="#programs" className="block text-white hover:text-emerald-400 transition-colors">Programs</a>
              <a href="#trainers" className="block text-white hover:text-emerald-400 transition-colors">Trainers</a>
              <a href="#nutrition" className="block text-white hover:text-emerald-400 transition-colors">Nutrition</a>
              <a href="#testimonials" className="block text-white hover:text-emerald-400 transition-colors">Reviews</a>
              <a href="#pricing" className="block text-white hover:text-emerald-400 transition-colors">Pricing</a>
              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => setIsLoginOpen(true)}
                  className="w-full bg-gradient-to-r from-emerald-400 to-blue-500 text-white px-6 py-3 rounded-full"
                >
                  Login / Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md mx-4 border border-white/20">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Login to CoreX</h2>
              <button
                onClick={() => setIsLoginOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-500 hover:to-blue-600 text-white py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Sign In
              </button>
              <div className="text-center">
                <span className="text-white/70">Don't have an account? </span>
                <a href="#" className="text-emerald-400 hover:text-emerald-300 transition-colors">Sign up</a>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};