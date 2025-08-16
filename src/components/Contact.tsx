import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-teal-900 dark:from-black dark:via-gray-900 dark:to-blue-950 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Get In Touch</h2>
          <p className="text-xl text-gray-300 dark:text-gray-400 mb-12">
            I'm always open to discussing new opportunities, innovative projects, and collaborations in electrical engineering and technology.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center group">
              <div className="inline-flex p-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Phone size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Phone</h3>
              <p className="text-gray-300 dark:text-gray-400">+91 9108487101</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex p-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Mail size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <p className="text-gray-300 dark:text-gray-400">tarunnandgouli27@gmail.com</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex p-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <MapPin size={32} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Location</h3>
              <p className="text-gray-300 dark:text-gray-400">Bengaluru, Karnataka</p>
            </div>
          </div>
          
          <div className="flex justify-center gap-6">
            <a
              href="mailto:tarunnandgouli27@gmail.com"
              className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <Send size={20} />
              Send Email
            </a>
            
            <a
              href="https://linkedin.com/in/tarun"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
            
            <a
              href="https://github.com/Tarun-create8"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <Github size={20} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;