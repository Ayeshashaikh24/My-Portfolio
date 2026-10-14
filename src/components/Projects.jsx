import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, Kanban, ShoppingBag, Film, Sparkles, Activity, Building2 } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'protiviti-audit',
      title: 'Protiviti Audit & Project Management Platform',
      category: 'fullstack',
      duration: '01/2026 – Present',
      icon: <Activity size={24} className="text-teal-500 dark:text-teal-400" />,
      description: 'An enterprise-grade project and audit administration application supporting multiple user roles, automated workflow approvals, and KYC integrations.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Material UI (MUI)', 'Chart.js', 'REST APIs'],
      details: [
        'Developed an enterprise Audit & Project Management Platform supporting multiple user roles.',
        'Built React.js dashboards with Chart.js for KPI visualization and reporting.',
        'Developed and integrated REST APIs for audit management and workflow automation.',
        'Implemented RBAC, approval workflows, escalation management, inventory management, KYC modules, bulk Excel upload, and export functionality.',
        'Managed frontend-backend integration for secure and scalable enterprise workflows.'
      ]
    },
    {
      id: 'mcf-municipal',
      title: 'MCF – Municipal Management & Inventory Platform',
      category: 'fullstack',
      duration: 'Present',
      icon: <Building2 size={24} className="text-emerald-600 dark:text-emerald-400" />,
      description: 'An enterprise municipal management platform covering RWA, park & community hall bookings, purchase management, stock inventory, and fleet management dashboards.',
      tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'REST APIs'],
      details: [
        'Developed and enhanced the RWA module, including park management, community hall bookings, payment integration, and document management.',
        'Worked on the Purchase & Central Store module, implementing purchase management, stock requests, inventory tracking, UOM integration, and master data management.',
        'Developed Vehicle Inventory Management features for vehicle records, assignment tracking, and fleet management dashboards.',
        'Integrated REST APIs to enable seamless communication between frontend and backend services.',
        'Built responsive UI components and dashboards to improve data visibility and operational efficiency.'
      ]
    },
    {
      id: 'scholastic-test-masters',
      title: 'Scholastic Test Masters - Student Dashboard Platform',
      category: 'fullstack',
      duration: '02/2025 – 03/2026',
      icon: <Kanban size={24} className="text-indigo-650 dark:text-indigo-400" />,
      description: 'Full-stack academic progress monitoring system featuring live lecture modules, transaction sheets, and payment integrations.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Razorpay', 'Zoom API', 'Chart.js', 'Tailwind CSS'],
      details: [
        'Developed a full-stack student dashboard platform for academic progress tracking.',
        'Built modules for lectures, assignments, study materials, attendance, and demo classes.',
        'Developed backend APIs for transactions, invoices, and course fee management.',
        'Integrated Razorpay Payment Gateway and Zoom APIs.',
        'Built dashboards for performance analysis and reporting.'
      ]
    },
    {
      id: 'edumaster-crm',
      title: 'EduMaster CRM - Education Management Platform',
      category: 'fullstack',
      duration: '01/2024 – 01/2025',
      icon: <Layers size={24} className="text-purple-600 dark:text-purple-400" />,
      description: 'A multi-role management dashboard featuring JWT Authentication, role restrictions, and real-time student analytics.',
      tech: ['React.js', 'MUI', 'Tailwind CSS', 'JWT Auth', 'RBAC', 'Razorpay', 'Zoom API', 'Chart.js'],
      details: [
        'Developed secure multi-role modules using JWT Authentication and RBAC.',
        'Built real-time dashboards for student progress tracking and business analytics.',
        'Integrated Razorpay Payment Gateway and Zoom APIs.',
        'Designed responsive, mobile-first UI using Material UI and Tailwind CSS.'
      ]
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Shopping Platform',
      category: 'frontend',
      duration: 'Mid 2023',
      icon: <ShoppingBag size={24} className="text-pink-650 dark:text-pink-400" />,
      description: 'A sleek, frontend e-commerce solution utilizing Redux for seamless cart handling, billing summaries, and post-purchase confirmation flows.',
      tech: ['React.js', 'Redux', 'Vanilla CSS', 'HTML5', 'ES6 JavaScript'],
      details: [
        'Displayed products dynamically with title, price, description and image galleries.',
        'Implemented centralized state cart management (add, edit quantities, delete).',
        'Built full order summary calculations, checkout flow, and receipt confirmation.'
      ]
    },
    {
      id: 'movie-list',
      title: 'Movie List Explorer Application',
      category: 'frontend',
      duration: 'Late 2022',
      icon: <Film size={24} className="text-blue-500 dark:text-blue-400" />,
      description: 'Interactive entertainment explorer application allowing users to search, filter, and save their favorite movies and TV shows.',
      tech: ['React.js', 'JavaScript (ES6)', 'CSS3', 'REST API Fetch'],
      details: [
        'Enabled users to search and browse movies using real-time API integrations.',
        'Implemented user-saved favorites storage using state and local storage.',
        'Utilized clean state-driven list views for responsive render layouts.'
      ]
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-slate-50/50 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-900/60 relative overflow-hidden">
      {/* Animated orb */}
      <motion.div
        style={{ position: 'absolute', top: 40, right: 0, width: 384, height: 384, borderRadius: '50%', background: 'rgba(20,184,166,0.05)', filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0 }}
        animate={{ x: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 80 }}
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-teal-500 dark:from-indigo-400 dark:to-teal-400">Projects Portfolio</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              A curated selection of applications representing full-stack architectures, interactive dashboards, and optimized UI systems.
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-2 p-1 bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl self-start md:self-auto shadow-sm dark:shadow-none">
            {['all', 'fullstack', 'frontend'].map((f) => (
              <motion.button
                key={f}
                onClick={() => setFilter(f)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-indigo-650 dark:bg-indigo-600 text-white shadow-md'
                    : 'text-slate-605 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-200'
                }`}
              >
                {f === 'all' ? 'All' : f === 'fullstack' ? 'Full Stack' : 'Frontend Apps'}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Project Card Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="bg-white/80 dark:bg-slate-950/65 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 p-6 sm:p-8 rounded-2xl hover:border-slate-350 dark:hover:border-slate-700/80 transition-all flex flex-col justify-between group shadow-xl relative overflow-hidden"
              >
                {/* Visual decoration overlay */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/10 to-transparent pointer-events-none group-hover:scale-150 transition-transform duration-500"></div>

                <div>
                  {/* Card Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-600 dark:text-slate-300">
                      {project.icon}
                    </div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-900">
                      {project.duration}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-slate-950 dark:text-slate-100 group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors mb-3 flex items-center gap-2">
                    {project.title}
                    <Sparkles size={14} className="opacity-0 group-hover:opacity-100 text-teal-500 dark:text-teal-400 transition-opacity" />
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Project Details bullets */}
                  <div className="space-y-2 mb-6">
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Key Details:</h4>
                    {project.details.map((detail, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs text-slate-650 dark:text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400 mt-1.5 flex-shrink-0"></span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Badges & Footer Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-100 dark:border-slate-900">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-900 text-slate-600 dark:text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-teal-650 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300 transition-colors cursor-pointer">
                      <span>Simulated Preview</span>
                      <ExternalLink size={12} />
                    </span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
