import React from 'react';
import { Calendar, ExternalLink, Zap, Brain, Home, Sun } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Real-Time Auction Bidding Indicator Using Visual Alert System",
      period: "Jan 2025 – Mar 2025",
      description: "Designed and implemented a real-time auction bidding system using ESP32 and motion detection sensors. Developed a visual alert mechanism with LED indicators to eliminate manual oversight.",
      technologies: ["ESP32", "Motion Sensors", "LED Systems", "Real-time Processing"],
      icon: <Zap className="text-blue-600" size={32} />,
      status: "Current"
    },
    {
      title: "Overload and Overheating Detection using STM32CubeIDE and NanoEdge AI",
      period: "Oct 2024 – Jan 2025",
      description: "Built an AI-based condition monitoring system using STM32 and NanoEdge AI to detect motor overload and overheating in real time. Enabled predictive maintenance for industrial automation.",
      technologies: ["STM32", "NanoEdge AI", "Machine Learning", "Industrial Automation"],
      icon: <Brain className="text-purple-600" size={32} />,
      status: "Completed"
    },
    {
      title: "Smart Home Automation",
      period: "Jun 2024 – Sep 2024",
      description: "Created a Wi-Fi-enabled home automation system using ESP32 and Blynk for real-time control of LED and fan operations, and implemented PWM-based speed adjustment and IoT integration for energy efficiency.",
      technologies: ["ESP32", "Blynk", "PWM", "IoT", "Wi-Fi"],
      icon: <Home className="text-green-600" size={32} />,
      status: "Completed"
    },
    {
      title: "Design of Solar Lantern",
      period: "May 2024 – Jun 2024",
      description: "Engineered a solar-powered lantern using photovoltaic panels, battery storage, and LED lighting with optimized circuitry for energy efficiency and extended battery life in off-grid applications.",
      technologies: ["Solar Panels", "Battery Management", "LED Systems", "Circuit Design"],
      icon: <Sun className="text-yellow-600" size={32} />,
      status: "Completed"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">Featured Projects</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-105 border border-gray-100 dark:border-gray-600 group"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-600 dark:to-gray-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      {project.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={16} className="text-gray-500 dark:text-gray-400" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{project.period}</span>
                      </div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'Current' 
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' 
                          : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm rounded-full border border-blue-200 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-800/50 transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;