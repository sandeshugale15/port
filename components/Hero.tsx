import React from 'react';
import { PROFILE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <div className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-2">
            Available for freelance
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">{PROFILE.name}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-400 font-light">
            {PROFILE.title}
          </h2>
          <p className="text-lg text-slate-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
            {PROFILE.about}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <a href="#projects" className="px-8 py-3 bg-accent hover:bg-accentHover text-slate-900 font-semibold rounded-lg transition-colors duration-200">
              View Work
            </a>
            <a href="#contact" className="px-8 py-3 border border-slate-700 hover:border-accent text-slate-300 hover:text-white rounded-lg transition-colors duration-200">
              Contact Me
            </a>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative w-80 h-80 mx-auto">
             {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-slate-700 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-slate-700"></div>
            {/* Image Placeholder */}
            <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl bg-slate-800">
                <img 
                    src="https://picsum.photos/400/400?grayscale" 
                    alt="Profile" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;