import React from 'react';
import { BookOpen, Award } from 'lucide-react';

const Coursework = () => {
  const courses = [
    {
      title: "STM32 Programming",
      department: "EEE Dept, DSCE",
      type: "Technical Course"
    },
    {
      title: "VLSI Design",
      department: "ECE Dept, DSCE",
      type: "Technical Course"
    },
    {
      title: "PLC, SCADA, and VFD Training",
      department: "EEE Dept, DSCE",
      type: "Industrial Training"
    }
  ];

  const activities = [
    {
      title: "Inclusive Trek Volunteer",
      organization: "The Inclusion Movement",
      description: "Volunteered in supporting children with disabilities in outdoor challenges, demonstrating commitment to social inclusion and community service."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Coursework */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl text-white shadow-lg">
                  <BookOpen size={28} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Coursework</h2>
              </div>
              
              <div className="space-y-6">
                {courses.map((course, index) => (
                  <div
                    key={index}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{course.title}</h3>
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 text-sm rounded-full font-medium">
                        {course.type}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{course.department}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Extra-curricular */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl text-white shadow-lg">
                  <Award size={28} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Activities</h2>
              </div>
              
              <div className="space-y-6">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-gray-200/50 dark:border-gray-700/50"
                  >
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{activity.title}</h3>
                    <p className="text-teal-600 dark:text-teal-400 font-medium mb-3">{activity.organization}</p>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{activity.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Coursework;