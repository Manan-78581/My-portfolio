import React from 'react';

const About = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-portfolio-bg-light text-portfolio-text px-4 sm:px-8 md:px-16"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-portfolio-accent mb-12 animate-fade-in">
          About Me
        </h2>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
          {/* Left Column - Text */}
          <div className="md:w-3/5 space-y-6 animate-fade-in delay-100">
            <p className="text-lg text-portfolio-text-light leading-relaxed">
              Hello! I'm Manan Kathuria, a dedicated Full-Stack Developer passionate about building impactful, user-centric web applications. 
              With expertise in React, Node.js, robust databases, and cloud deployment, 
              I specialize in turning ideas into scalable, efficient, and future-ready solutions.
            </p>
            <p className="text-lg text-portfolio-text-light leading-relaxed">
             I’m quick to adapt to new technologies and love integrating AI-powered features into projects, helping businesses stay ahead with intelligent, innovative solutions. 
             My focus is always on solving problems, delivering results, and creating digital experiences that leave a lasting impact.
            </p>
            <p className="text-lg text-portfolio-text-light leading-relaxed">
             When I’m not coding, I’m exploring new tech trends or contributing to 
             open-source projects — always seeking the next opportunity to turn technology into real-world value.
            </p>
             <a
            href="manan-kathuria-webdev-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300"
          >
            Download Resume
          </a>
          </div>

          {/* Right Column - Stats/Highlights */}
          <div className="md:w-2/5 grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in delay-200">
            {/* Experience Card */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-portfolio-accent/30 hover:border-portfolio-accent transition duration-300">
              <h3 className="text-3xl font-bold text-portfolio-accent mb-2">6+</h3>
              <p className="text-portfolio-text-light">Participated in Dev Challenges</p>
            </div>
            {/* Projects Card */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-portfolio-accent/30 hover:border-portfolio-accent transition duration-300">
              <h3 className="text-3xl font-bold text-portfolio-accent mb-2">7+</h3>
              <p className="text-portfolio-text-light">Completed Projects</p>
            </div>
            {/* Technologies Card */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-portfolio-accent/30 hover:border-portfolio-accent transition duration-300">
              <h3 className="text-3xl font-bold text-portfolio-accent mb-2">10+</h3>
              <p className="text-portfolio-text-light">Technologies Mastered</p>
            </div>
            {/* Clients/Happy Users Card (Adjust as needed) */}
            <div className="bg-gray-800 p-6 rounded-lg shadow-xl border border-portfolio-accent/30 hover:border-portfolio-accent transition duration-300">
              <h3 className="text-3xl font-bold text-portfolio-accent mb-2">5+</h3>
              <p className="text-portfolio-text-light">Open Source Contributions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
