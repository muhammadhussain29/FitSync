import { MapPin, Phone, Mail, Facebook, Instagram, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-red-600 via-red-800 to-red-600 text-white overflow-hidden">

      <div className="absolute top-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-8">
        <div className="flex flex-wrap justify-between gap-6 lg:gap-12">
          {/* Brand Info */}
          <div className="w-full md:w-[45%] lg:w-[23%]">
            <div className="flex items-center gap-3 mb-6 md:justify-start justify-center">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                FitSync
              </h3>
            </div>

            <p className="text-slate-300 leading-relaxed mb-6 md:text-left text-center">
              At FitSync, we are committed to helping you achieve your fitness goals with expert guidance, top-notch facilities, and a supportive community. Join us on the journey to a healthier, stronger you!
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 group md:justify-start justify-center">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-red-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <p className="text-slate-300">House 123/C, XYZ Road, City</p>
              </div>

              <div className="flex items-center gap-3 group md:justify-start justify-center">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-red-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <p className="text-slate-300">000-000-000</p>
              </div>
            </div>

            <div className="flex gap-3 md:justify-start justify-center">
              <button className="w-11 h-11 bg-slate-800 hover:bg-gradient-to-br hover:from-red-600 hover:to-red-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-red-600/30 group">
                <Facebook className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
              </button>
              <button className="w-11 h-11 bg-slate-800 hover:bg-gradient-to-br hover:from-red-600 hover:to-red-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-red-600/30 group">
                <Instagram className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
              </button>
              <button className="w-11 h-11 bg-slate-800 hover:bg-gradient-to-br hover:from-red-600 hover:to-red-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-red-600/30 group">
                <Mail className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-300" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="w-full md:w-[22%] lg:w-[12%] md:text-left text-center">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li className="group">
                <Link to="/" className="text-slate-300 hover:text-red-500 transition-colors duration-300 flex items-center gap-2 md:justify-start justify-center">
                  <span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300"></span>
                  Home
                </Link>
              </li>
              <li className="group">
                <Link to="/blog" className="text-slate-300 hover:text-red-500 transition-colors duration-300 flex items-center gap-2 md:justify-start justify-center">
                  <span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300"></span>
                  Blog
                </Link>
              </li>
              <li className="group">
                <Link to="/product" className="text-slate-300 hover:text-red-500 transition-colors duration-300 flex items-center gap-2 md:justify-start justify-center">
                  <span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300"></span>
                  Product
                </Link>
              </li>
              <li className="group">
                <Link to="/gallery" className="text-slate-300 hover:text-red-500 transition-colors duration-300 flex items-center gap-2 md:justify-start justify-center">
                  <span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300"></span>
                  Gallery
                </Link>
              </li>
              <li className="group">
                <Link to="/member" className="text-slate-300 hover:text-red-500 transition-colors duration-300 flex items-center gap-2 md:justify-start justify-center">
                  <span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300"></span>
                  Join FitSync
                </Link>
              </li>
            </ul>
          </div>

          {/* Latest Blogs */}
          <div className="w-full md:w-[22%] lg:w-[20%] md:text-left text-center">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Latest Blogs
            </h3>
            <ul className="space-y-4">
              <li className="group">
                <Link to="/blog/fitness-tips" className="block hover:text-red-500 transition-colors duration-300">
                  <p className="text-slate-200 font-medium group-hover:text-red-500 transition-colors duration-300">
                    Top 10 Fitness Tips
                  </p>
                  <p className="text-sm text-slate-400 mt-1">10-Oct-2024</p>
                </Link>
              </li>
              <li className="group">
                <Link to="/blog/nutrition-guide" className="block hover:text-red-500 transition-colors duration-300">
                  <p className="text-slate-200 font-medium group-hover:text-red-500 transition-colors duration-300">
                    Essential Nutrition Guide
                  </p>
                  <p className="text-sm text-slate-400 mt-1">10-Oct-2024</p>
                </Link>
              </li>
              <li className="group">
                <Link to="/blog/workout-plans" className="block hover:text-red-500 transition-colors duration-300">
                  <p className="text-slate-200 font-medium group-hover:text-red-500 transition-colors duration-300">
                    Best Workout Plans
                  </p>
                  <p className="text-sm text-slate-400 mt-1">10-Oct-2024</p>
                </Link>
              </li>
              <li className="group">
                <Link to="/blog/mental-health" className="block hover:text-red-500 transition-colors duration-300">
                  <p className="text-slate-200 font-medium group-hover:text-red-500 transition-colors duration-300">
                    Mind & Body Wellness
                  </p>
                  <p className="text-sm text-slate-400 mt-1">10-Oct-2024</p>
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="w-full md:w-full lg:w-[25%] md:text-left text-center">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Reach Out to Us
            </h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Have questions or need assistance? Drop us a message, and we&apos;ll get back to you soon!
            </p>
            <form className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-3 pr-10 rounded-xl text-slate-900 bg-slate-100 border-2 border-transparent outline-none focus:border-red-500 focus:bg-white transition-all duration-300"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              </div>
              <textarea
                placeholder="Your message"
                className="w-full p-3 rounded-xl text-slate-900 bg-slate-100 border-2 border-transparent h-24 outline-none focus:border-red-500 focus:bg-white transition-all duration-300 resize-none"
              ></textarea>
              <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/30 flex items-center justify-center gap-2 group">
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 FitSync. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <Link to="/privacy" className="hover:text-red-500 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-red-500 transition-colors duration-300">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
