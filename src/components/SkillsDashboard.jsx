import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { Code2, Server, Settings, ShieldCheck, Sparkles } from 'lucide-react';

const SkillsDashboard = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    setIsDark(document.documentElement.classList.contains('dark'));
    return () => observer.disconnect();
  }, []);

  const skillsData = {
    frontend: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'Tailwind CSS / Material UI', level: 95 },
      { name: 'Framer Motion', level: 85 },
      { name: 'Chart.js / ApexCharts', level: 90 },
      { name: 'Figma to Code Design', level: 85 },
    ],
    backend: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 90 },
      { name: 'MySQL', level: 85 },
      { name: 'MongoDB (NoSQL)', level: 85 },
      { name: 'PostgreSQL', level: 80 },
    ],
    api: [
      { name: 'REST APIs Integration', level: 95 },
      { name: 'JWT Authentication', level: 90 },
      { name: 'Role-Based Access Control (RBAC)', level: 90 },
      { name: 'Razorpay / Zoom APIs', level: 90 },
      { name: 'Axios / Fetch API', level: 95 },
    ],
    tools: [
      { name: 'Git/GitHub', level: 95 },
      { name: 'AWS S3 Deployments', level: 80 },
      { name: 'Component Architecture', level: 90 },
      { name: 'Performance Optimization', level: 90 },
      { name: 'CI/CD & Serverless API', level: 80 },
      { name: 'Lazy Loading / Code Splitting', level: 85 },
      { name: 'Agile/Scrum Practices', level: 90 },
    ],
    ai: [
      { name: 'Antigravity AI Agent', level: 95 },
      { name: 'Windsurf', level: 90 },
      { name: 'ChatGPT', level: 95 },
      { name: 'Kiro', level: 85 },
      { name: 'Claude AI', level: 95 },
    ],
  };

  // Data formatted specifically for the radar chart
  const chartData = [
    { subject: 'Frontend', A: 95, B: 100, fullMark: 100 },
    { subject: 'Backend & DB', A: 90, B: 100, fullMark: 100 },
    { subject: 'API & Auth', A: 90, B: 100, fullMark: 100 },
    { subject: 'Tools & DevOps', A: 85, B: 100, fullMark: 100 },
    { subject: 'AI Co-pilots', A: 90, B: 100, fullMark: 100 },
    { subject: 'Performance', A: 90, B: 100, fullMark: 100 },
  ];

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: <Code2 size={18} /> },
    { id: 'backend', name: 'Backend & DB', icon: <Server size={18} /> },
    { id: 'api', name: 'API & Auth', icon: <ShieldCheck size={18} /> },
    { id: 'tools', name: 'Tools & DevOps', icon: <Settings size={18} /> },
    { id: 'ai', name: 'AI Co-pilots', icon: <Sparkles size={18} /> },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50/50 dark:bg-slate-900/30 border-y border-slate-200 dark:border-slate-900 relative overflow-hidden">
      {/* Animated background orb */}
      <motion.div
        style={{ position: 'absolute', top: -80, right: -80, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12), transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0 }}
        animate={{ scale: [1, 1.3, 1], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 80 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-teal-500 dark:from-indigo-400 dark:to-teal-400">Skills &amp; Expertise</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A visual mapping of my technical competencies and software engineering practices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Skill Tabs and Progress meters */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Category Navigation Pills */}
            <div className="flex flex-wrap gap-2.5 p-1.5 bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                      : 'text-slate-605 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-202 hover:bg-slate-200/50 dark:hover:bg-slate-900/60'
                  }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Selected Category Skill Bars */}
            <div className="space-y-5 p-6 rounded-2xl bg-white dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60 backdrop-blur-sm shadow-xl">
              {skillsData[activeCategory].map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-slate-800 dark:text-slate-200">{skill.name}</span>
                    <span className="text-teal-650 dark:text-teal-400 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-indigo-500 to-teal-400 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Dynamic Radar Chart */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[420px] p-6 rounded-2xl bg-white dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/60 backdrop-blur-sm shadow-xl">
              <h3 className="text-center font-semibold text-slate-700 dark:text-slate-300 mb-6 text-sm uppercase tracking-wider">
                Full-Stack Competency Mapping
              </h3>
              
              <div className="h-[280px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid stroke={isDark ? '#334155' : '#cbd5e1'} />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: isDark ? '#94a3b8' : '#475569', fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: isDark ? '#475569' : '#94a3b8' }} />
                    <Radar
                      name="Ayesha"
                      dataKey="A"
                      stroke="#6366f1"
                      fill="#6366f1"
                      fillOpacity={0.25}
                    />
                    <Tooltip 
                      contentStyle={{
                        background: isDark ? '#0f172a' : '#ffffff',
                        border: `1px solid ${isDark ? '#334155' : '#cbd5e1'}`,
                        borderRadius: '8px',
                        color: isDark ? '#f8fafc' : '#0f172a',
                        fontSize: '12px'
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800/60 text-center">
                <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                  * Chart compiled based on project frequency and technology mastery level.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );

};

export default SkillsDashboard;
