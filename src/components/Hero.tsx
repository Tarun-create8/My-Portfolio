import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 pt-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-400/20 dark:bg-teal-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/10 dark:bg-purple-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-teal-700 dark:from-white dark:via-blue-300 dark:to-teal-300 bg-clip-text text-transparent mb-4 animate-fade-in">
              TARUN
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6 animate-fade-in-delay-1">
              Aspiring Electrical & Electronics Engineer
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-gray-600 dark:text-gray-400 mb-8 animate-fade-in-delay-2">
              <div className="flex items-center gap-2">
                <Phone size={20} className="text-blue-600 dark:text-blue-400" />
                <span>+91 9108487101</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-blue-600 dark:text-blue-400" />
                <span>Bengaluru, Karnataka</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={20} className="text-blue-600 dark:text-blue-400" />
                <span>tarunnandgouli27@gmail.com</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mb-8 animate-fade-in-delay-3">
              <a
                href="https://linkedin.com/in/tarun"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Tarun-create8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-700 dark:to-gray-800 text-white px-6 py-3 rounded-lg hover:from-gray-900 hover:to-black dark:hover:from-gray-600 dark:hover:to-gray-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>
          
          <div id="about" className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-8 md:p-12 text-left animate-fade-in-delay-4 hover:shadow-2xl transition-all duration-500">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">About Me</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              An aspiring Electrical and Electronics Engineer currently pursuing a Bachelor of Engineering (B.E.). 
              Proficient in embedded systems, IoT, and electrical circuit analysis. Skilled in C, MATLAB, and STM32 programming, 
              with hands-on experience in AI-driven condition monitoring, automation systems, and renewable energy projects. 
              Seeking opportunities to apply problem-solving skills and technical expertise to develop innovative engineering solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;