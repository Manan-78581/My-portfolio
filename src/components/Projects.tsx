import React from 'react';

interface ProjectProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  technologies: string[]; // Added technologies array
  demoLink?: string;
  repoLink?: string;
}

const projects: ProjectProps[] = [
  {
    id: '1',
    title: 'Hospital Management System',
    description: 'A full-stack Hospital Management System built with MERN (MongoDB, Express, React, Node.js) to streamline hospital operations such as patient management, doctor appointments, staff handling, and medical records.',
    imageUrl: 'https://placehold.co/600x400/1e1e1e/8e2de2?text=Hospital+Management+System',
    technologies: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
    demoLink: 'https://github.com/Manan-78581/hospital-management-systemm',
    repoLink: '#',
  },
  {
    id: '2',
    title: 'LogEthix',
    description: 'A full-stack keylogging system that captures keystrokes, user metadata, and device info in real-time using Node.js and MongoDB.',
    imageUrl: 'https://placehold.co/600x400/1e1e1e/8e2de2?text=LogEthix',
    technologies: ['Node.js', 'MongoDB', 'HTML', ' JavaScript', 'CSS'],
    demoLink: 'https://github.com/Manan-78581/LogEthix',
    repoLink: '#',
  },
  {
    id: '3',
    title: 'GuardianX',
    description: 'GuardianX is a real-time log monitoring tool that detects suspicious activities by analyzing system logs for unusual patterns or threats. It flags issues like failed logins or malicious behavior and raises alerts instantly, helping users identify and respond to potential security risks quickly and easily.',
    imageUrl: 'https://placehold.co/600x400/1e1e1e/8e2de2?text=GuardianX',
    technologies: ['Python', 'JavaScript', ' HTML', 'CSS'],
    demoLink: 'https://github.com/Manan-78581/GuardianX',
    repoLink: '#',
  },
  {
    id: '4',
    title: 'ClickSmart',
    description: 'ClickSmart is a full-stack interactive quiz platform focused on helping users learn and test their knowledge of cybersecurity..',
    imageUrl: 'https://placehold.co/600x400/1e1e1e/8e2de2?text=ClickSmart',
    technologies: ['Flask', 'Bootstrap', 'MongoDB'],
    demoLink: 'https://github.com/Manan-78581/ClickSmart',
    repoLink: '#',
  },
  {
    id: '5',
    title: 'SpoofSniff',
    description: 'SpoofSniff is a robust, Python-based network monitoring tool designed to detect various forms of DNS (Domain Name System) spoofing and cache poisoning attacks in real-time on a local network.',
    imageUrl: 'https://placehold.co/600x400/1e1e1e/8e2de2?text=SpoofSniff',
    technologies: ['Python', 'Scapy', 'Tkinter', 'Dnspython'],
    demoLink: 'https://github.com/Manan-78581/SpoofSniff',
    repoLink: '#',
  },
  {
    id: '6',
    title: 'ConnectFlow',
    description: 'ConnectFlow is an interactive routing simulator that visualizes optimal network paths using Dijkstra’s algorithm with animated graph traversal.',
    imageUrl: 'https://placehold.co/600x400/1e1e1e/8e2de2?text=ConnectFlow',
    technologies: ['Python', 'c/c++', 'Javascript'],
    demoLink: 'https://github.com/Manan-78581/ConnectFlow',
    repoLink: '#',
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-12 md:py-16 lg:py-24 bg-portfolio-bg text-portfolio-text px-4 sm:px-8 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-portfolio-accent mb-12 animate-fade-in">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="bg-portfolio-bg-light rounded-lg shadow-xl overflow-hidden
                         border border-portfolio-accent/20 hover:border-portfolio-accent/50 transition duration-300
                         transform hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-48 object-cover border-b border-portfolio-accent/10"
                onError={(e) => {
                  (e.target as HTMLImageElement).onerror = null;
                  (e.target as HTMLImageElement).src = `https://placehold.co/600x400/1e1e1e/8e2de2?text=${project.title.replace(/\s/g, '+')}`;
                }}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-portfolio-text mb-3">
                  {project.title}
                </h3>
                <p className="text-portfolio-text-light text-sm mb-4">
                  {project.description}
                </p>
                {/* Technologies section */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-portfolio-accent/20 text-portfolio-accent text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {/* "View Project" link */}
                <a
                  href={project.demoLink || project.repoLink} // Prioritize demoLink, fallback to repoLink
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-portfolio-accent font-semibold
                             hover:text-portfolio-accent-dark transition-colors duration-300"
                >
                  View Project
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/Manan-78581/" // You might want to link this to a dedicated "All Projects" page or section
            className="inline-block bg-portfolio-accent text-white px-8 py-3 rounded-md shadow-lg
                       hover:bg-portfolio-accent-dark transition animate-glow-pulse font-semibold"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
