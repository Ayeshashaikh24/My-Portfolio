import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Full Stack Developer',
      company: 'SIEC Education Pvt. Ltd',
      duration: '01/2024 – Present',
      location: 'Gurgaon, India',
      tags: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'JWT Auth', 'RBAC', 'Razorpay', 'Zoom API', 'Material UI', 'Tailwind CSS', 'AWS S3'],
      achievements: [
        'Developed and maintained full-stack web applications using React.js, Node.js, Express.js, and MySQL.',
        'Built responsive and reusable frontend components using React.js, Material UI, and Tailwind CSS.',
        'Designed and integrated REST APIs for seamless communication between frontend and backend.',
        'Implemented JWT Authentication and Role-Based Access Control (RBAC) for secure user management.',
        'Worked with MySQL and MongoDB for schema design, CRUD operations, and backend optimization.',
        'Integrated Razorpay Payment Gateway and Zoom APIs for payments and virtual learning.',
        'Managed Git/GitHub, AWS S3 deployments, and collaborated in Agile/Scrum teams.'
      ]
    },
    {
      role: 'Frontend Developer',
      company: 'Mozark',
      duration: '07/2022 – 12/2023',
      location: 'Delhi, India',
      tags: ['React.js', 'JavaScript', 'REST APIs', 'UI Libraries', 'Agile', 'Git/GitHub', 'Sprint Planning'],
      achievements: [
        'Developed scalable React.js applications using reusable components and modular architecture.',
        'Integrated REST APIs for dynamic data rendering and optimized frontend data handling.',
        'Built reusable UI libraries to improve application scalability and maintainability.',
        'Collaborated with backend developers and QA teams to deliver production-ready features.',
        'Participated in Agile development, sprint planning, and code reviews.',
        'Managed source code using Git/GitHub.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Decorative lines & glows */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-teal-500 dark:from-indigo-400 dark:to-teal-400">Experience Journey</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A walkthrough of my professional journey, including key projects delivered and product contributions.
          </p>
        </div>

        {/* Timeline Structure */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-8 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              className="relative pl-8 md:pl-12 group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              {/* Timeline Indicator Node */}
              <div className="absolute left-[-17px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-md group-hover:border-indigo-500 transition-colors duration-300">
                <Briefcase size={14} className="text-indigo-650 dark:text-indigo-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors" />
              </div>

              {/* Experience Card */}
              <div className="bg-white dark:bg-slate-950/40 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700/80 transition-all duration-300 shadow-xl relative">
                
                {/* Meta details */}
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors duration-200">
                      {exp.role}
                    </h3>
                    <h4 className="text-base font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                      {exp.company}
                    </h4>
                  </div>
                  
                  <div className="flex flex-col sm:items-end text-sm text-slate-500 dark:text-slate-400 gap-1 font-mono">
                    <span className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-full text-xs text-indigo-600 dark:text-indigo-300 font-semibold">
                      <Calendar size={12} />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-slate-550 dark:text-slate-500 mt-1 md:mt-0">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-3 mb-6">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                      <CheckCircle size={16} className="text-teal-600 dark:text-teal-500 mt-0.5 flex-shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags used in this role */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800/60">
                  {exp.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 text-slate-650 dark:text-slate-400 hover:text-indigo-650 dark:hover:text-white transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
