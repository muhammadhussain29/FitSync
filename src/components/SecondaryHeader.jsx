import React from 'react';

const SecondaryHeader = ({ heading, subheading, button, text, bgImg }) => {
  const defaultBg = 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg';

  return (
    <header className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImg || defaultBg})` }}
      >
        {/* <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-slate-800/85"></div> */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
      </div>

      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-red-600/15 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {subheading && 
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600/20 border border-red-500/30 backdrop-blur-sm mb-8 animate-fade-in">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-red-400 uppercase tracking-wider">
            {subheading}
          </span>
        </div>
        }

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
          <span className="bg-gradient-to-r from-white via-red-100 to-red-200 bg-clip-text text-transparent drop-shadow-2xl">
            {heading}
          </span>
        </h1>

        <div className="relative mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="absolute -inset-4 bg-gradient-to-r from-red-600/0 via-red-600/10 to-red-600/0 blur-xl"></div>
          <p className="relative text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            {text}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          {button.map((elem, index) => (
            <button
              key={index}
              className={`
                group relative px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 overflow-hidden
                ${
                  index === 0
                    ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-600/30 hover:shadow-xl hover:shadow-red-600/50'
                    : 'bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 hover:bg-white/20 hover:border-white/40'
                }
              `}
            >
              {index === 0 && (
                <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
              <span className="relative z-10 flex items-center gap-2">
                {elem}
                {index === 0 && (
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

    </header>
  );
};

export default SecondaryHeader;
