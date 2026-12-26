import { forwardRef } from 'react';
import { Info, Dumbbell, Users, Target, Award, TrendingUp } from 'lucide-react';

const About = forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      className="relative py-20 px-6 sm:px-8 lg:px-12 bg-white overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-4">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-red-600">About Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            About <span className="text-red-600">FitSync</span>
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Where Strength Meets Commitment
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Who We Are */}
          <div className="group relative bg-white rounded-3xl p-8 sm:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/10 to-transparent rounded-bl-full"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-red-500/5 to-transparent rounded-tr-full"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg shadow-red-500/30 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Info className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                Who We Are
              </h3>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                At FitSync, we are more than just a gym—we are a supportive community. Our team is composed of passionate fitness enthusiasts, expert trainers, and individuals who share a common goal: to help you become your best self.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <p className="text-slate-600">
                  Whether your focus is weight loss, muscle gain, or overall wellness, we are committed to providing the guidance and motivation needed every step of the way.
                </p>
              </div>
            </div>
          </div>

          {/* What We Offer */}
          <div className="group relative bg-gradient-to-br from-red-600 to-red-700 rounded-3xl p-8 sm:p-10 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                <Dumbbell className="w-8 h-8 text-red-600" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                What We Offer
              </h3>

              <p className="text-base sm:text-lg text-red-50 leading-relaxed">
                At FitSync, we provide all the tools you need to reach your fitness goals. From expert trainers and personalized workout plans to group classes and state-of-the-art equipment, we offer a variety of services designed to help you succeed.
              </p>

              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-red-50">
                  Whether you&apos;re looking to build strength, improve endurance, or stay active, we&apos;ve got everything covered to ensure you meet your fitness aspirations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats / Features */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-red-200">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-red-50 rounded-xl mb-4 group-hover:bg-red-100 transition-colors">
              <Users className="w-6 h-6 text-red-600" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Community</h4>
            <p className="text-sm text-slate-600">Supportive environment</p>
          </div>

          <div className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-red-200">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-red-50 rounded-xl mb-4 group-hover:bg-red-100 transition-colors">
              <Target className="w-6 h-6 text-red-600" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Focused</h4>
            <p className="text-sm text-slate-600">Goal-oriented plans</p>
          </div>

          <div className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-red-200">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-red-50 rounded-xl mb-4 group-hover:bg-red-100 transition-colors">
              <Award className="w-6 h-6 text-red-600" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Excellence</h4>
            <p className="text-sm text-slate-600">Top-tier equipment</p>
          </div>

          <div className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-red-200">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-red-50 rounded-xl mb-4 group-hover:bg-red-100 transition-colors">
              <TrendingUp className="w-6 h-6 text-red-600" />
            </div>
            <h4 className="text-xl font-bold text-slate-900 mb-2">Progress</h4>
            <p className="text-sm text-slate-600">Track your growth</p>
          </div>
        </div>
      </div>
    </section>
  );
});

About.displayName = "About";

export default About;
