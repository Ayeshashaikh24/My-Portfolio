import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, GraduationCap, Award, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from './Brands';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Form data preparation for Web3Forms API
    const formDataObj = new FormData();
    // Paste your Web3Forms access key here:
    formDataObj.append("access_key", "YOUR_ACCESS_KEY_HERE"); 
    formDataObj.append("name", formData.name);
    formDataObj.append("email", formData.email);
    formDataObj.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataObj
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      // Clear status indicator after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const contactDetails = [
    { icon: <Mail className="text-indigo-400" size={20} />, label: 'Email', value: 'ayeshas241999@gmail.com', href: 'mailto:ayeshas241999@gmail.com' },
    { icon: <Phone className="text-teal-400" size={20} />, label: 'Phone', value: '8975770286', href: 'tel:8975770286' },
    { icon: <MapPin className="text-purple-400" size={20} />, label: 'Location', value: 'Gurgaon, India', href: null },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-[-100px] left-[10%] w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-teal-500 dark:from-indigo-400 dark:to-teal-400">Touch & Connect</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Feel free to drop a message, reach out directly, or check my educational qualifications below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Cards + Academic Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="bg-white dark:bg-slate-950/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 shadow-xl">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">Contact Info</h3>
              <div className="space-y-4">
                {contactDetails.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-850 hover:border-indigo-500/20 transition-all">
                    <div className="p-3 bg-slate-100 dark:bg-slate-950 rounded-lg">
                      {detail.icon}
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold">{detail.label}</p>
                      {detail.href ? (
                        <a href={detail.href} className="text-sm font-medium text-slate-800 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400 transition-colors">
                          {detail.value}
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{detail.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic & Certifications Card */}
            <div className="bg-white dark:bg-slate-950/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <GraduationCap className="text-indigo-600 dark:text-indigo-400" size={20} />
                  Education
                </h3>
                <div className="pl-4 border-l-2 border-indigo-200 dark:border-indigo-500/30">
                  <h4 className="text-sm font-bold text-slate-850 dark:text-slate-200">B.Tech in Electronics & Telecommunications</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Fabtech Technical Campus Sangola</p>
                  <div className="flex justify-between items-center mt-2 text-xs font-mono">
                    <span className="text-slate-450 dark:text-slate-500">2017 – 2021</span>
                    <span className="text-teal-650 dark:text-teal-400 font-semibold bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded border border-teal-100 dark:border-teal-900/30">Score: 84%</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
                  <Award className="text-teal-650 dark:text-teal-400" size={20} />
                  Certifications
                </h3>
                <div className="space-y-4">
                  <div className="pl-4 border-l-2 border-teal-200 dark:border-teal-500/30">
                    <h4 className="text-sm font-bold text-slate-850 dark:text-slate-200">FullStack Web Development</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Newton School Certification Program</p>
                    <p className="text-[11px] text-indigo-650 dark:text-indigo-455 mt-1.5 font-semibold">Comprehensive Full-Stack software engineering credentials.</p>
                  </div>
                  <div className="pl-4 border-l-2 border-teal-250 dark:border-teal-500/30">
                    <h4 className="text-sm font-bold text-slate-850 dark:text-slate-200">Build and Deploy APIs with Serverless CI/CD</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">API deployment, pipeline automation, and serverless architectures.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-950/40 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl relative">
              <h3 className="text-xl font-bold text-slate-950 dark:text-slate-100 mb-6">Send A Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-805 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-805 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or role opportunities..."
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-805 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all duration-300 disabled:opacity-55 cursor-pointer shadow-lg shadow-indigo-600/20"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
                {submitStatus === 'error' && (
                  <p className="text-red-500 text-xs font-semibold text-center mt-3 animate-pulse">
                    Oops! Failed to send message. Please verify your connection and try again.
                  </p>
                )}
              </form>

              {/* Status messages */}
              {submitStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center z-10 border border-slate-200 dark:border-slate-800"
                >
                  <div className="w-16 h-16 bg-teal-50 dark:bg-teal-500/10 rounded-full flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4 border border-teal-500/30">
                    <CheckCircle size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Message Sent Successfully!</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm max-w-sm">
                    Thank you for reaching out, Ayesha will get back to you as soon as possible.
                  </p>
                </motion.div>
              )}
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="mt-20 pt-8 border-t border-slate-200 dark:border-slate-900 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Ayesha Shaikh. Built with React.js & Tailwind CSS.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
