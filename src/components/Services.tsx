import React, { useState } from "react";

const services = [
  {
    title: "💻 Full-Stack Web Development",
    points: [
      "Modern responsive websites using React, Next.js, and TypeScript",
      "RESTful APIs and backend services with Node.js and Express",
      "Database integration with MongoDB, MySQL, and PostgreSQL"
    ],
  },
  {
    title: "🎨 UI/UX Design & Frontend",
    points: [
      "Clean, modern interfaces with Tailwind CSS and styled-components",
      "Interactive animations and smooth user experiences",
      "Mobile-first responsive design for all devices"
    ],
  },
  {
    title: "⚙️ Backend Development & APIs",
    points: [
      "Secure RESTful APIs with proper authentication and authorization",
      "Database design, optimization, and efficient query management",
      "Server-side logic implementation and business rule validation"
    ],
  },
  {
    title: "🛒 E-Commerce Solutions",
    points: [
      "Custom online stores with shopping cart and checkout systems",
      "Payment gateway integrations (Stripe, PayPal, Razorpay)",
      "Inventory management and order processing systems"
    ],
  },
  {
    title: "🔒 Cybersecurity Solutions",
    points: [
      "Security audits and vulnerability assessments for web applications",
      "Implementation of secure coding practices and data protection",
      "Network monitoring tools and intrusion detection systems"
    ],
  },
  {
    title: "🚀 DevOps & Deployment",
    points: [
      "Cloud deployment on AWS, Vercel, Netlify, and Heroku",
      "CI/CD pipeline setup with GitHub Actions and automated testing",
      "Domain configuration, SSL certificates, and DNS management"
    ],
  },
  {
    title: "🧩 Maintenance & Support",
    points: [
      "Regular updates, security patches, and performance optimization",
      "Bug fixes, troubleshooting, and technical issue resolution",
      "Database backups, monitoring, and disaster recovery planning"
    ],
  },
  {
    title: "📈 SEO & Analytics",
    points: [
      "On-page SEO optimization and meta tag implementation",
      "Google Analytics setup and conversion tracking configuration",
      "Site speed optimization and Core Web Vitals improvement"
    ],
  },
];

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex(prev => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev - 1 + services.length) % services.length);
  };

  return (
    <section id="services" className="py-12 md:py-20 bg-portfolio-bg-light overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8 md:mb-20 text-portfolio-accent">
          What I Offer
        </h2>
        
        <div className="relative max-w-4xl mx-auto h-80 md:h-80 h-96 overflow-hidden">
          <button
            onClick={prevSlide}
            className="absolute left-4 bottom-4 md:top-1/2 md:-translate-y-1/2 z-20 bg-portfolio-accent hover:bg-portfolio-accent-dark rounded-full p-3 transition-all duration-300 shadow-lg hover:shadow-portfolio-glow"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 bottom-4 md:top-1/2 md:-translate-y-1/2 z-20 bg-portfolio-accent hover:bg-portfolio-accent-dark rounded-full p-3 transition-all duration-300 shadow-lg hover:shadow-portfolio-glow"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="relative w-full h-full flex items-center justify-center">
            {services.map((service, index) => {
              const isActive = index === currentIndex;
              const offset = index - currentIndex;
              
              return (
                <div
                  key={index}
                  className={`absolute w-80 md:h-72 h-80 bg-portfolio-bg rounded-xl border transition-all duration-500 ease-out ${
                    isActive 
                      ? 'z-10 scale-100 blur-0 opacity-100 border-portfolio-accent/50 shadow-portfolio-glow' 
                      : 'z-0 scale-95 blur-sm opacity-60 border-gray-800/30'
                  }`}
                  style={{
                    transform: `translateX(${offset * 20}px) translateY(${Math.abs(offset) * 10}px) scale(${isActive ? 1 : 0.95})`,
                  }}
                >
                  <div className="p-4 md:p-6 h-full flex flex-col">
                    <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-portfolio-accent">
                      {service.title}
                    </h3>
                    <ul className="list-disc list-inside space-y-2 md:space-y-3 text-portfolio-text-light text-sm md:text-sm flex-1">
                      {service.points.map((point, i) => (
                        <li key={i} className="leading-relaxed">{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-portfolio-accent shadow-portfolio-glow' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}