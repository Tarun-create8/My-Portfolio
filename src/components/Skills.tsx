import React from 'react';
import { Code, Cpu, PenTool as Tool, Users } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code size={28} />,
      skills: ["C", "Python", "HTML/CSS"],
      color: "blue"
    },
    {
      title: "Microcontrollers",
      icon: <Cpu size={28} />,
      skills: ["Arduino", "ESP32", "STM32", "8051", "Raspberry Pi"],
      color: "teal"
    },
    {
      title: "Tools & Software",
      icon: <Tool size={28} />,
      skills: ["MATLAB", "STM32CubeIDE", "NanoEdge AI", "Keil Microvision", "Arduino IDE", "LTSpice"],
      color: "orange"
    },
    {
      title: "Soft Skills",
      icon: <Users size={28} />,
      skills: ["Problem-Solving", "Leadership", "Analytical Skills"],
      color: "green"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "bg-blue-50 border-blue-200 text-blue-800",
      teal: "bg-teal-50 border-teal-200 text-teal-800",
      orange: "bg-orange-50 border-orange-200 text-orange-800",
      green: "bg-green-50 border-green-200 text-green-800"
    };
    return colorMap[color as keyof typeof colorMap];
  };

  const getIconColor = (color: string) => {
    const colorMap = {
      blue: "text-blue-600",
      teal: "text-teal-600",
      orange: "text-orange-600",
      green: "text-green-600"
    };
    return colorMap[color as keyof typeof colorMap];
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">Technical Skills</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 p-8 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 ${getIconColor(category.color)}`}>
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300 hover:scale-110 hover:shadow-md cursor-default ${getColorClasses(category.color)}`}
                    >
                      {skill}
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

export default Skills;