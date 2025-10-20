import React from 'react';
import { ChevronRight, Dumbbell, Trophy } from 'lucide-react';

const Hero = ({ onLearnMore }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

      {/* Ambient Glows */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 border border-red-600/30 backdrop-blur-sm">
            <Dumbbell className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-red-500">Welcome to FitSync</span>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight">
              <span className=" text-white">Push Your</span>{" "}
              <span className=" bg-gradient-to-r from-red-600 via-red-400 to-red-700 bg-clip-text text-transparent animate-gradient">
                 Limits
              </span>
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-light text-gray-200">
              Unleash Your Inner Strength
            </p>
          </div>

          {/* Description */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed">
            Join <span className="text-red-500 font-semibold">FitSync</span> and transform your fitness journey. 
            With expert trainers, state-of-the-art equipment, and a motivating community, 
            we help you achieve your goals and stay stronger every day.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onLearnMore}
              className="group relative px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/40"
            >
              <span className="relative z-10 flex items-center gap-2">
                Learn More
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>

            <button className="group px-8 py-4 border-2 border-gray-700 rounded-xl font-semibold text-white hover:border-red-600 hover:bg-red-600/10 transition-all duration-300">
              <span className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-red-500" />
                View Achievements
              </span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-12">
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="text-3xl font-bold text-red-500">500+</div>
              <div className="text-sm text-gray-400 mt-1">Active Members</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="text-3xl font-bold text-white">50+</div>
              <div className="text-sm text-gray-400 mt-1">Expert Trainers</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="text-3xl font-bold text-red-500">24/7</div>
              <div className="text-sm text-gray-400 mt-1">Gym Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
