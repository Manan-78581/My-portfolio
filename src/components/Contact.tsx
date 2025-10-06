import React, { useState, useEffect } from 'react';

// This component represents the Contact section of a portfolio website.
// It includes contact information (email, phone, location) and a contact form.
const Contact = () => {
  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-portfolio-bg text-portfolio-text px-4 sm:px-8 md:px-16"
    >
      {/* Reverted max-w to 4xl for a more contained layout as seen in the design */}
      <div className="max-w-4xl mx-auto">
        {/* Main Section Heading and Sub-text */}
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-portfolio-accent mb-4 animate-fade-in">
          Get In Touch
        </h2>
        <p className="text-lg text-portfolio-text-light text-center mb-12 max-w-2xl mx-auto animate-fade-in delay-100">
          Have a project in mind? I'd love to hear from you. Let's
          discuss how we can work together.
        </p>

        {/* Adjusted grid columns for wider right column (form) */}
        {/* md:col-span-2 for left column and md:col-span-3 for right column creates a 2/5 to 3/5 split */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Left Column - Contact Info ("Let's Connect") - takes 2/5 width on medium screens */}
          <div className="md:col-span-2 animate-fade-in delay-200">
            <h3 className="text-2xl font-bold text-portfolio-text mb-6">Let's Connect</h3>
            <div className="space-y-6 text-portfolio-text-light">
              {/* Email Card */}
              <div className="bg-portfolio-bg-light p-5 rounded-lg border border-portfolio-accent/30 flex items-center">
                <span className="text-portfolio-accent mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <div>
                  <p className="font-medium text-portfolio-text text-lg">Email</p>
                  <p className="text-portfolio-text-light">manankathuria2005@gmail.com</p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-portfolio-bg-light p-5 rounded-lg border border-portfolio-accent/30 flex items-center">
                <span className="text-portfolio-accent mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <div>
                  <p className="font-medium text-portfolio-text text-lg">Phone</p>
                  <p className="text-portfolio-text-light">+91 8529678581</p>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-portfolio-bg-light p-5 rounded-lg border border-portfolio-accent/30 flex items-center">
                <span className="text-portfolio-accent mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <div>
                  <p className="font-medium text-portfolio-text text-lg">Location</p>
                  <p className="text-portfolio-text-light">Punjab, INDIA</p>
                </div>
              </div>
            </div>
            
            {/* Social Media Icons 
            <h3 className="text-2xl font-bold text-portfolio-text mt-10 mb-6">Follow Me</h3>*/}
            <div className="flex space-x-4"> {/* Space between icons */}
            
             {/* GitHub Icon - Updated hover style 
             <a 
            href="https://github.com/Manan-78581" target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center h-10 w-10
             text-portfolio-text-light hover:text-portfolio-accent transition-colors duration-300"
            >
            <svg role="img"viewBox="0 0 24 24" className="h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg"
            >
            <title>GitHub</title>
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.38.6.11.82-.26.82-.58 0-.28-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.84 1.84 1.84 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.46-2.38 1.24-3.22-.12-.3-.54-1.52.15-3.18 0 0 1-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02.01 2.04.14 3 .41 2.28-1.55 3.27-1.23 3.27-1.23.68 1.66.27 2.88.15 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.23 0 1.61-.02 2.9-.02 3.29 0 .32.21.69.83.57C20.56 22.09 24 17.59 24 12 24 5.37 18.63 0 12 0z" />
             </svg>
            </a>*/}
              {/* LinkedIn Icon 
              <a href="https://www.linkedin.com/in/manan-kathuria005/" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center h-12 w-12 rounded-lg border-2 border-portfolio-accent
                             text-portfolio-accent hover:bg-portfolio-accent hover:text-white transition-all duration-300
                             transform hover:-translate-y-1">
                <svg role="img" viewBox="0 0 24 24" className="h-6 w-6 fill-current" xmlns="http://www.w3.org/2000/svg"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.568c0-1.328-.027-3.044-1.852-3.044-1.853 0-2.136 1.445-2.136 2.934v5.679H9.276V9.417h3.419v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 6.879v7.016zM5.005 6.725c-1.16 0-2.096-.935-2.096-2.096 0-1.159.936-2.095 2.096-2.095 1.16 0 2.096.936 2.096 2.095 0 1.16-.936 2.096-2.096 2.096zm1.781 13.727H3.225V9.417h3.561v11.035zM22.227 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.456C23.208 24 24 23.227 24 22.271V1.729C24 .774 23.208 0 22.227 0z"/></svg>
              </a>*/}
              {/* Twitter/X Icon 
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center h-12 w-12 rounded-lg border-2 border-portfolio-accent
                             text-portfolio-accent hover:bg-portfolio-accent hover:text-white transition-all duration-300
                             transform hover:-translate-y-1">
                <svg role="img" viewBox="0 0 24 24" className="h-6 w-6 fill-current" xmlns="http://www.w3.org/2000/svg"><title>X</title><path d="M18.901 1.153h3.682L14.402 10.3l7.305 12.016h-6.223L11.54 14.16.592 22.3h-3.683L8.68 13.01.523 1.153h6.224L12.32 8.358zm-2.092 19.34L3.894 2.84h2.24L20.89 21.652h-2.081z"/></svg>
              </a>*/}
            </div>
          </div>

          {/* Right Column - Contact Form - takes 3/5 width on medium screens */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const params = new URLSearchParams();
      params.append('name', formData.name);
      params.append('email', formData.email);
      params.append('subject', formData.subject);
      params.append('message', formData.message);
      
      const url = `https://script.google.com/macros/s/AKfycbzEXfySJMBNFyKK-MTOc0ILcyV_X7sWgf6TYFQiyh-es2osfgjFUJt8gZok7yXkl2EZ/exec?${params.toString()}`;
      
      await fetch(url, { method: 'GET', mode: 'no-cors' });
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Auto-hide success message after 10 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 10000);
    } catch (error) {
      setSubmitStatus('error');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="md:col-span-3 animate-fade-in delay-300">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-portfolio-text-light text-sm font-medium mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-portfolio-bg-light border border-portfolio-accent/30
                         text-portfolio-text focus:outline-none focus:ring-2 focus:ring-portfolio-accent
                         placeholder-portfolio-text-light/70"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-portfolio-text-light text-sm font-medium mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-md bg-portfolio-bg-light border border-portfolio-accent/30
                         text-portfolio-text focus:outline-none focus:ring-2 focus:ring-portfolio-accent
                         placeholder-portfolio-text-light/70"
              placeholder="your.email@example.com"
            />
          </div>
        </div>
        <div>
          <label htmlFor="subject" className="block text-portfolio-text-light text-sm font-medium mb-2">
            Subject *
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-md bg-portfolio-bg-light border border-portfolio-accent/30
                       text-portfolio-text focus:outline-none focus:ring-2 focus:ring-portfolio-accent
                       placeholder-portfolio-text-light/70"
            placeholder="What's this about?"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-portfolio-text-light text-sm font-medium mb-2">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            className="w-full p-3 rounded-md bg-portfolio-bg-light border border-portfolio-accent/30
                       text-portfolio-text focus:outline-none focus:ring-2 focus:ring-portfolio-accent
                       placeholder-portfolio-text-light/70"
            placeholder="Tell me about your project or say hello..."
          ></textarea>
        </div>
        
        {submitStatus === 'success' && (
          <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-md text-green-400">
            ✅ Message sent successfully! I'll get back to you soon.
          </div>
        )}
        
        {submitStatus === 'error' && (
          <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-md text-red-400">
            ❌ Failed to send message. Please try again or email me directly.
          </div>
        )}
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-portfolio-accent text-white px-6 py-3 rounded-md shadow-lg
                     hover:bg-portfolio-accent-dark transition animate-glow-pulse font-semibold
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

export default Contact;

// Tailwind CSS Configuration (to be placed in tailwind.config.js or equivalent)
// This configuration defines custom colors and keyframe animations used in the component.
/*
module.exports = {
  theme: {
    extend: {
      colors: {
        'portfolio-bg': '#0F172A', // Dark slate blue
        'portfolio-bg-light': '#1E293B', // Slightly lighter slate blue for cards/inputs
        'portfolio-text': '#F8FAFC', // Off-white for main text
        'portfolio-text-light': '#CBD5E1', // Light gray for secondary text
        'portfolio-accent': '#6366F1', // Indigo for accents and highlights
        'portfolio-accent-dark': '#4F46E5', // Darker indigo for hover states
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 0px rgba(99, 102, 241, 0)' },
          '50%': { boxShadow: '0 0 15px rgba(99, 102, 241, 0.6)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-delay-100': 'fadeIn 0.6s ease-out forwards 0.1s',
        'fade-in-delay-200': 'fadeIn 0.6s ease-out forwards 0.2s',
        'fade-in-delay-300': 'fadeIn 0.6s ease-out forwards 0.3s',
        'glow-pulse': 'glowPulse 2s infinite ease-in-out',
      },
    },
  },
  plugins: [],
};
*/
