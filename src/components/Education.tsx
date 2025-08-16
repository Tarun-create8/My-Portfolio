import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      institution: "Dayananda Sagar College of Engineering",
      degree: "B.E. in Electrical and Electronics Engineering",
      location: "Bengaluru, Karnataka",
      period: "2022 – 2026",
      grade: "7.76 CGPA",
      current: true
    },
    {
      institution: "Dr. Channbasaveshwar Gurukul P.U. Science College",
      degree: "Karnataka PUC Board",
      location: "Bhalki, Karnataka",
      period: "2020 – 2022",
      grade: "76.5%",
      current: false
    },
    {
      institution: "Guru Nanak Dev Public School",
      degree: "CBSE Board",
      location: "Bidar, Karnataka",
      period: "2020",
      grade: "74.2%",
      current: false
    }
  ];

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">Education</h2>
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl shadow-lg transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${
                  edu.current 
                    ? 'bg-gradient-to-r from-blue-50 to-teal-50 dark:from-blue-900/30 dark:to-teal-900/30 border-l-4 border-blue-600 dark:border-blue-400' 
                    : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div className="flex items-center gap-3 mb-2 md:mb-0">
                    <div className={`p-2 rounded-lg transition-all duration-300 ${
                      edu.current 
                        ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                        : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                    }`}>
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{edu.institution}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{edu.location}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-1">
                      <Calendar size={16} className="text-gray-500 dark:text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-400">{edu.period}</span>
                    </div>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold transition-all duration-300 ${
                      edu.current 
                        ? 'bg-blue-600 dark:bg-blue-500 text-white' 
                        : 'bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200'
                    }`}>
                      {edu.grade}
                    </div>
                  </div>
                </div>
                
                <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">{edu.degree}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;