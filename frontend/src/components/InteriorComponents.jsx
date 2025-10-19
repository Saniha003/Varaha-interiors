// components/InteriorComponents.jsx

import { useState } from 'react';
import { Menu, X, ChevronRight, Home, Palette, Users, Phone } from 'lucide-react';

// Logo Component
export const Logo = () => (
  <div className="relative">
    <svg className="h-10 w-10" viewBox="0 0 50 50" fill="none">
      <circle cx="25" cy="25" r="23" stroke="#D97706" strokeWidth="2" fill="none"/>
      <path d="M15 15 L25 35 L35 15" stroke="#D97706" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="25" cy="38" r="1.5" fill="#D97706"/>
      <rect x="23.5" y="10" width="3" height="3" fill="#D97706" transform="rotate(45 25 11.5)"/>
    </svg>
  </div>
);

// Navigation Component
export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Logo />
            <span className="ml-2 text-2xl font-bold text-gray-900">VARAHA INTERIOR'S</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-amber-600 transition">Home</a>
            <a href="#services" className="text-gray-700 hover:text-amber-600 transition">Services</a>
            <a href="#portfolio" className="text-gray-700 hover:text-amber-600 transition">Portfolio</a>
            <a href="#contact" className="text-gray-700 hover:text-amber-600 transition">Contact</a>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#home" className="block px-3 py-2 text-gray-700 hover:bg-amber-50 rounded">Home</a>
            <a href="#services" className="block px-3 py-2 text-gray-700 hover:bg-amber-50 rounded">Services</a>
            <a href="#portfolio" className="block px-3 py-2 text-gray-700 hover:bg-amber-50 rounded">Portfolio</a>
            <a href="#contact" className="block px-3 py-2 text-gray-700 hover:bg-amber-50 rounded">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero Component
export const Hero = () => (
  <section id="home" className="relative h-screen">
    <div 
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
    </div>
    
    <div className="relative h-full flex items-center justify-center text-center px-4">
      <div className="max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Transform Your Space
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8">
          Creating beautiful, functional interiors that reflect your unique style
        </p>
        <button className="bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-700 transition transform hover:scale-105 inline-flex items-center">
          Get Started
          <ChevronRight className="ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  </section>
);

// Services Component
export const Services = () => {
  const services = [
    {
      icon: <Home className="h-8 w-8 text-amber-600" />,
      title: "Residential Design",
      description: "Transform your home into a sanctuary that perfectly balances aesthetics and functionality."
    },
    {
      icon: <Palette className="h-8 w-8 text-amber-600" />,
      title: "Color Consultation",
      description: "Expert color selection to create the perfect mood and atmosphere for your space."
    },
    {
      icon: <Users className="h-8 w-8 text-amber-600" />,
      title: "Commercial Spaces",
      description: "Create inspiring work environments that boost productivity and reflect your brand."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">Comprehensive design solutions for every space</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Portfolio Component
export const Portfolio = () => {
  const projects = [
    {
      title: "Modern Living",
      category: "Residential",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
    },
    {
      title: "Luxury Kitchen",
      category: "Kitchen Design",
      img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80"
    },
    {
      title: "Minimalist Bedroom",
      category: "Bedroom",
      img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80"
    }
  ];

  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Recent Projects</h2>
          <p className="text-xl text-gray-600">Explore our latest design transformations</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer">
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-80 object-cover transition transform group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <p className="text-amber-400 text-sm font-semibold mb-1">{project.category}</p>
                  <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Component
export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Let's Create Something Beautiful</h2>
            <p className="text-gray-300 text-lg mb-8">
              Ready to transform your space? Get in touch with our team of expert designers today.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="h-6 w-6 text-amber-500 mr-4" />
                <span className="text-lg">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <svg className="h-6 w-6 text-amber-500 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-lg">hello@varahainteriors.com</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg">
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-amber-500 text-white placeholder-gray-400"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-amber-500 text-white placeholder-gray-400"
              />
              <textarea 
                rows="4" 
                placeholder="Tell us about your project" 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-amber-500 text-white placeholder-gray-400"
              ></textarea>
              <button 
                onClick={handleSubmit}
                className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
export const Footer = () => (
  <footer className="bg-black text-gray-400 py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p>&copy; 2025 VARAHA INTERIOR'S. All rights reserved.</p>
    </div>
  </footer>
);