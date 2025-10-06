import React from 'react';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center bg-portfolio-bg text-portfolio-text text-center px-4 pt-24 sm:pt-0 relative overflow-hidden"
    >
      {/* Glowing background effect for the hero section */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-portfolio-accent/20 rounded-full filter blur-3xl opacity-50 animate-float-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-portfolio-accent/15 rounded-full filter blur-3xl opacity-40 animate-float-slow delay-500"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Blur light behind text - adjusted for more prominent glow */}
        {/* Changed opacity from opacity-70 to opacity-50 to make it dimmer */}
        <div className="absolute -top-10 sm:-top-16 w-full h-32 sm:h-48 bg-portfolio-accent/30 rounded-full filter blur-3xl opacity-50 transform scale-x-150"></div>

        <h1 className="text-5xl sm:text-7xl font-extrabold mb-4 animate-fade-in relative z-20">
          Hi, I'm <span className="text-portfolio-accent">Manan kathuria</span>
        </h1>
        <p className="text-xl sm:text-2xl max-w-3xl text-portfolio-text-light animate-fade-in delay-100 relative z-20">
          A passionate Full-Stack Developer crafting beautiful, performant web experiences.
          I specialize in React, Node.js, and modern web technologies.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in delay-200 relative z-20">
          <a
            href="#projects"
            className="bg-portfolio-accent text-white px-6 py-3 rounded-md shadow-lg hover:bg-portfolio-accent-dark transition animate-glow-pulse font-semibold"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="border border-portfolio-accent text-portfolio-accent px-6 py-3 rounded-md hover:bg-portfolio-accent hover:text-white transition font-semibold"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
