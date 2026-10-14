import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './Brands';

/* ── Typing effect hook ── */
const useTypingEffect = (words, speed = 90, pause = 1800) => {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx(w => (w + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
};

/* ── Animated counter component ── */
const AnimatedCounter = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (1600 / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, target]);

  return (
    <p ref={ref} className="text-2xl font-bold text-slate-800 dark:text-slate-200">
      {count}{suffix}
    </p>
  );
};

const Hero = () => {
  const roles = ['Full Stack Developer', 'React.js Specialist', 'FastAPI Engineer', 'UI/UX Craftsman'];
  const typedRole = useTypingEffect(roles);

  const stats = [
    { label: 'Years Experience', value: 4, suffix: '+' },
    { label: 'Dashboard Boost', value: 30, suffix: '%' },
    { label: 'Projects Done', value: 7, suffix: '+' },
    { label: 'Satisfaction', value: 100, suffix: '%' },
  ];

  const floatingBadges = ['React.js', 'FastAPI', 'PostgreSQL', 'Node.js', 'Tailwind CSS', 'Python'];

  // Random particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    color: ['#6366f1', '#14b8a6', '#a855f7', '#f59e0b'][i % 4],
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 3,
    distance: Math.random() * 30 + 10,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
  };
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 90, damping: 14 } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">

      {/* ── Floating Particles ── */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            top: p.top,
            left: p.left,
            background: p.color,
            opacity: 0.25,
          }}
          animate={{ y: [0, -p.distance, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
        />
      ))}

      {/* ── Animated Moving Orbs ── */}
      <motion.div
        className="orb-glow top-20 left-10 bg-indigo-650/15"
        style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', filter: 'blur(120px)', opacity: 0.15, pointerEvents: 'none', zIndex: 0, background: 'rgba(99,102,241,0.15)' }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="orb-glow bottom-20 right-10 bg-teal-500/15"
        style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', filter: 'blur(120px)', opacity: 0.15, pointerEvents: 'none', zIndex: 0, background: 'rgba(20,184,166,0.15)' }}
        animate={{ x: [0, -35, 0], y: [0, 25, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', filter: 'blur(100px)', opacity: 0.1, pointerEvents: 'none', zIndex: 0, background: 'rgba(168,85,247,0.2)', top: '50%', left: '50%', translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* ── Left Content ── */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-250 dark:border-slate-800 text-teal-600 dark:text-teal-400 text-sm font-medium"
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-teal-500 dark:bg-teal-400"
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              Available for Freelance &amp; Full-time Roles
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight"
            >
              Hi, I'm{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-teal-500 dark:from-indigo-400 dark:via-purple-400 dark:to-teal-400">
                Ayesha Shaikh
              </span>
            </motion.h1>

            {/* Typing Role */}
            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300 min-h-[2rem] flex items-center gap-1"
            >
              <span>{typedRole}</span>
              <motion.span
                className="inline-block w-0.5 h-6 bg-indigo-500 ml-0.5"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity }}
              />
            </motion.h2>

            {/* Bio */}
            <motion.p
              variants={itemVariants}
              className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Passionate Full Stack Developer with 4+ years of experience building scalable, responsive, and high-performance web applications using React.js, Next.js, Node.js, Express.js, JavaScript, TypeScript, and MySQL.
            </motion.p>

            {/* Floating Tech Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
              {floatingBadges.map((badge, i) => (
                <motion.span
                  key={badge}
                  className="px-3 py-1 text-xs font-semibold rounded-full border border-indigo-500/30 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 cursor-default"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
                  whileHover={{ scale: 1.15, borderColor: '#6366f1', boxShadow: '0 0 10px rgba(99,102,241,0.4)' }}
                >
                  {badge}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.06, boxShadow: '0 0 28px rgba(99,102,241,0.55)' }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-600/30 transition-all duration-300"
              >
                View My Projects
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.1, repeat: Infinity }}>
                  <ArrowRight size={16} />
                </motion.span>
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-indigo-650 dark:hover:text-white font-medium transition-all duration-300"
              >
                Get In Touch
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4 items-center text-slate-500 dark:text-slate-400 pt-2">
              <span className="text-xs uppercase tracking-wider font-semibold">Connect:</span>
              {[
                { href: 'https://github.com/Ayeshashaikh24', icon: <Github size={20} />, label: 'GitHub' },
                { href: 'https://linkedin.com/in/ayesha-shaikh24', icon: <Linkedin size={20} />, label: 'LinkedIn' },
                { href: 'mailto:ayeshas241999@gmail.com', icon: <Mail size={20} />, label: 'Email' },
              ].map(({ href, icon, label }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  whileHover={{ scale: 1.3, y: -3 }}
                  whileTap={{ scale: 0.85 }}
                  className="hover:text-indigo-600 dark:hover:text-white transition-colors"
                  aria-label={label}
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right Visuals ── */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35, type: 'spring', stiffness: 65 }}
          >
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              {/* Pulsing glow backdrop */}
              <motion.div
                className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-teal-500 blur-xl"
                animate={{ opacity: [0.12, 0.30, 0.12] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div className="relative bg-white/70 dark:bg-slate-950/65 backdrop-blur-md p-6 rounded-2xl border border-slate-250 dark:border-slate-800/80 shadow-2xl space-y-6">

                {/* Window dots */}
                <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-slate-800/60">
                  <div className="flex gap-1.5">
                    {['bg-red-500/80', 'bg-yellow-500/80', 'bg-green-500/80'].map((c, i) => (
                      <motion.span key={i} className={`w-3 h-3 rounded-full ${c}`} whileHover={{ scale: 1.5 }} />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">dashboard_preview.jsx</span>
                </div>

                {/* Animated Counter Stats */}
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/50 hover:border-indigo-500/40 transition-all"
                      whileHover={{ scale: 1.05, y: -2 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + idx * 0.1 }}
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">{stat.label}</p>
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </motion.div>
                  ))}
                </div>

                {/* Console block */}
                <div className="p-4 rounded-xl bg-slate-900 dark:bg-slate-950 font-mono text-xs space-y-2 border border-slate-800">
                  <div className="flex justify-between text-indigo-400">
                    <span>$ npm run dev</span>
                    <span className="text-slate-600">vite v5.0</span>
                  </div>
                  <motion.p
                    className="text-teal-400"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
                  >
                    &gt; Portfolio compiled successfully in 240ms
                  </motion.p>
                  {['Lighthouse score: 100% Performance', 'Responsive Layouts loaded'].map((line, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-1.5 text-slate-500"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.5 + i * 0.45 }}
                    >
                      <CheckCircle size={12} className="text-teal-400" />
                      <span>{line}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Experience tag */}
                <motion.div
                  className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-indigo-50/50 to-teal-50/50 dark:from-indigo-950/40 dark:to-teal-950/40 border border-indigo-100 dark:border-indigo-500/20"
                  whileHover={{ scale: 1.03 }}
                >
                  <motion.div
                    className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-sm"
                    animate={{ rotate: [0, 6, -6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    4Y
                  </motion.div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Full Stack Developer</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Austere Systems, SIEC &amp; Mozark</p>
                  </div>
                </motion.div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
