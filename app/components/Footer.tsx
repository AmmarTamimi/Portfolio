'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { 
  Heart,
  ArrowUp,
  Code2,
  CheckCircle
} from 'lucide-react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope 
} from 'react-icons/fa';

export default function Footer() {
  const [showToast, setShowToast] = useState(false);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Try to open mail app
    const mailtoLink = 'mailto:ammarmazher10@gmail.com';
    const mailtoWindow = window.open(mailtoLink, '_blank');
    
    // If mailto fails (no email client), copy to clipboard
    setTimeout(() => {
      if (!mailtoWindow || mailtoWindow.closed) {
        navigator.clipboard.writeText('ammarmazher10@gmail.com');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    }, 500);
  };

  const socialLinks = [
    { name: 'GitHub', icon: FaGithub, href: 'https://github.com/ammarmazher', color: 'hover:text-gray-300', onClick: null },
    { name: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com/in/ammarmazher', color: 'hover:text-blue-400', onClick: null },
    { name: 'Email', icon: FaEnvelope, href: '#', color: 'hover:text-red-400', onClick: handleEmailClick },
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const techStack = [
    'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Supabase'
  ];

  return (
    <footer className="relative bg-black border-t border-gray-800 overflow-hidden">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 z-50 animate-fade-in-up">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg shadow-lg">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm">Email copied to clipboard! 📧</span>
          </div>
        </div>
      )}

      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-950/10 via-transparent to-transparent" />
      
      {/* Animated Glow Effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Link href="/" className="inline-block">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Ammar Mazher
              </h3>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building exceptional digital experiences with modern technologies. 
              Passionate about creating beautiful, performant, and user-friendly applications.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Code2 className="w-4 h-4" />
              <span>Software Engineer</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-white font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-white font-semibold text-lg">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 text-xs rounded-full bg-gray-800/50 text-gray-400 border border-gray-700 hover:border-purple-500/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            <h4 className="text-white font-semibold text-lg">Connect</h4>
            <p className="text-gray-400 text-sm">
              Let's connect and create something amazing together.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target={social.name !== 'Email' ? "_blank" : undefined}
                  rel={social.name !== 'Email' ? "noopener noreferrer" : undefined}
                  onClick={social.onClick || undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded-full bg-gray-800/50 border border-gray-700 text-gray-400 ${social.color} transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500/10 cursor-pointer`}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-500 text-sm flex items-center gap-1 flex-wrap justify-center"
          >
            © {currentYear} Ammar Mazher. All rights reserved.
            <span className="text-purple-400">Made with</span>
            <Heart className="w-3 h-3 text-red-400 fill-red-400" />
            <span>using Next.js</span>
          </motion.p>

          {/* Footer Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-6 text-sm flex-wrap justify-center"
          >
            <Link href="/privacy" className="text-gray-500 hover:text-purple-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-purple-400 transition-colors">
              Terms of Service
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-gray-500 hover:text-purple-400 transition-colors group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-purple-400 rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/3 w-1 h-1 bg-pink-400 rounded-full animate-pulse delay-1000" />
      </div>
    </footer>
  );
}