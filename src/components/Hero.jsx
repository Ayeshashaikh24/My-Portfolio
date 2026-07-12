import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, FileText, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './Brands';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const stats = [
    { label: 'Years Experience', value: '3.5+' },
    { label: 'Dashboard Optimization', value: '+30%' },
    { label: 'Projects Completed', value: '7+' },
    { label: 'Satisfaction Rate', value: '100%' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Decorative Orbs */}
      <div className="orb-glow top-20 left-10 bg-indigo-650/15"></div>
      <div className="orb-glow bottom-20 right-10 bg-teal-500/15"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Hero Left Content */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Tag */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-250 dark:border-slate-800 text-teal-600 dark:text-teal-400 text-sm font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 dark:bg-teal-400 animate-pulse"></span>
              Available for Freelance & Full-time Roles
            </motion.div>

            {/* Main Greeting */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight"
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-teal-500 dark:from-indigo-400 dark:via-purple-400 dark:to-teal-400">Ayesha Shaikh</span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300"
            >
              Full Stack Developer
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Passionate Full Stack Developer with 3.5+ years of experience building scalable, responsive, and high-performance web applications using React.js, Next.js, Node.js, Express.js, JavaScript, TypeScript, and MySQL.
            </motion.p>

            {/* Social & Resume Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/40 transition-all duration-300"
              >
                View My Projects
                <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-750 text-slate-700 dark:text-slate-200 hover:text-indigo-650 dark:hover:text-white font-medium transition-all duration-300"
              >
                Get In Touch
              </a>
            </motion.div>

            {/* Social media connections */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 items-center text-slate-500 dark:text-slate-400 pt-2"
            >
              <span className="text-xs uppercase tracking-wider font-semibold">Connect:</span>
              <a href="https://github.com/Ayeshashaikh24" target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/ayesha-shaikh24" target="_blank" rel="noreferrer" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:ayeshas241999@gmail.com" className="hover:text-indigo-600 dark:hover:text-white transition-colors">
                <Mail size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Right Visuals - Mini Interactive Dashboard */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Decorative backdrop gradients */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-teal-500 opacity-20 blur-xl"></div>

              <div className="relative bg-white/70 dark:bg-slate-950/65 backdrop-blur-md p-6 rounded-2xl border border-slate-250 dark:border-slate-800/80 shadow-2xl space-y-6">
                {/* Window Header */}
                <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-slate-800/60">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                  </div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">dashboard_preview.jsx</span>
                </div>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/50 hover:border-indigo-500/30 transition-all">
                      <p className="text-xs text-slate-550 dark:text-slate-400 font-medium mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Simulated Console Logs/Process */}
                <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 font-mono text-xs text-slate-600 dark:text-slate-400 space-y-2 border border-slate-200 dark:border-slate-900">
                  <div className="flex justify-between text-indigo-650 dark:text-indigo-400">
                    <span>$ npm run dev</span>
                    <span className="text-slate-450 dark:text-slate-600">vite v5.0</span>
                  </div>
                  <p className="text-teal-650 dark:text-teal-400">&gt; Web portfolio compiled successfully in 240ms</p>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <CheckCircle size={12} className="text-teal-500 dark:text-teal-400" />
                    <span>Lighthouse score: 100% Performance</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <CheckCircle size={12} className="text-teal-500 dark:text-teal-400" />
                    <span>Responsive Layouts loaded</span>
                  </div>
                </div>

                {/* Mini Experience Tag */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-indigo-50/50 to-teal-50/50 dark:from-indigo-950/40 dark:to-teal-950/40 border border-indigo-100 dark:border-indigo-500/20">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                    3Y
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Full Stack Developer</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">SIEC Education & Mozark</p>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
