'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Mail, 
  MessageSquare, 
  Send, 
  MapPin, 
  Phone,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Lordicon from './Lordicon';
import { toast, ToastContainer } from 'react-toastify';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  setSubmitStatus({ type: null, message: '' });

  try {
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      setSubmitStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you soon.'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      throw new Error('Failed to send');
    }
  } catch (error) {
    setSubmitStatus({
      type: 'error',
      message: 'Something went wrong. Please try again later.'
    });
  } finally {
    setIsSubmitting(false);
    setTimeout(() => {
      setSubmitStatus({ type: null, message: '' });
    }, 5000);
  }
};

  const socialLinks = [
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:ammarmazher10@gmail.com',
      color: 'hover:bg-red-500',
      username: 'ammarmazher10@gmail.com'
    }
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ammarmazher10@gmail.com',
      href: 'mailto:ammarmazher10@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+92 347 2509990',
      href: 'tel:+92XXXXXXXXX'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Pakistan',
      href: '#'
    }
  ];

  return (
    <section id="contact" className="relative py-24 bg-black overflow-hidden">
        <ToastContainer
        theme='dark'
        />
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Have a project in mind? Let's discuss how we can work together to create something amazing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-purple-400" />
                Send Email
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2 text-sm font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2 text-sm font-medium">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label htmlFor="subject" className="block text-gray-300 mb-2 text-sm font-medium">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="Project Inquiry"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2 text-sm font-medium">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full cursor-pointer py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
                    isSubmitting
                      ? 'bg-gray-700 cursor-not-allowed'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-lg hover:shadow-purple-500/25'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Mail
                    </>
                  )}
                </motion.button>

                {/* Status Message */}
                {submitStatus.type && (
                  <div className={`p-3 rounded-lg flex items-center gap-2 ${
                    submitStatus.type === 'success' 
                      ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                      : 'bg-red-500/10 border border-red-500/30 text-red-400'
                  }`}>
                    {submitStatus.type === 'success' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <AlertCircle className="w-5 h-5" />
                    )}
                    <span className="text-sm">{submitStatus.message}</span>
                  </div>
                )}
              </form>
            </div>
          </motion.div>

          {/* Right Side - Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact Information */}
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
               {contactInfo.map((info, index) => (
  <motion.div
    key={info.label}
    className="flex items-center justify-between gap-4 p-3 rounded-lg bg-gray-800/30 border border-gray-700 hover:border-purple-500/50 transition-all group cursor-pointer"
    whileHover={{ x: 5 }}
    onClick={() => {
      if (index !== 2) {
        navigator.clipboard.writeText(info.value);
        toast.success(`${info.label} copied!`); // Show success toast
      }
    }}
  >
    <div className="flex items-center gap-4">
      <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors">
        <info.icon className="w-5 h-5 text-purple-400" />
      </div>
      <div>
        <p className="text-sm text-gray-400">{info.label}</p>
        <p className="text-white font-medium">{info.value}</p>
      </div>
    </div>
    
    {index !== 2  && (
      <Lordicon 
        src='https://cdn.lordicon.com/cfkiwvcc.json' 
        trigger='hover' 
        size={25} 
        colors='primary:#4f1091'
      />
    )}
  </motion.div>
))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="bg-linear-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20 p-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <p className="text-gray-300 text-sm">
                  <span className="text-white font-medium">Available for work</span> — Let's create something amazing together!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}