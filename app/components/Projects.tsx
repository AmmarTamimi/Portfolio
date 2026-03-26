'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  ExternalLink,  
  FileText, 
  Building2, 
  Car, 
  Heart, 
  Lock,
  ArrowUpRight,
  Code2,
  Database,
  Cloud,
  Sparkles
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Invoice Generator",
    description: "A full-featured invoice management system that generates professional invoices with real-time preview. Users can send invoices via email, download as PDF, and manage client data with secure authentication.",
    longDescription: "Built with Next.js and Supabase, this application provides a seamless invoicing experience with user authentication, database storage, and email integration. Features include auto-calculation, tax management, and invoice history tracking.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL", "React Hook Form", "PDF Generation"],
    features: [
      "Real-time invoice preview",
      "Email invoice delivery",
      "PDF download",
      "User authentication",
      "Invoice history",
      "Client management"
    ],
    icon: FileText,
    color: "from-blue-500 to-cyan-500",
    bgGlow: "bg-blue-500/10",
    demoLink: null,
    githubLink: "#", // Add your GitHub repo link if available
    challenges: "Implemented PDF generation with dynamic content and integrated email sending with proper formatting"
  },
  {
    id: 2,
    title: "Property Management System",
    description: "Comprehensive real estate management platform with advanced filtering, media storage, and property listing management. Supports multiple media uploads for each property.",
    longDescription: "A sophisticated property management solution for real estate businesses. Features include property listing management, advanced search filters, image/video uploads via Supabase Storage, and detailed property views.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "Storage API", "TypeScript", "Framer Motion"],
    features: [
      "Advanced filtering system",
      "Multi-media property uploads",
      "Property status tracking",
      "Search functionality",
      "Image optimization",
      "Responsive gallery"
    ],
    icon: Building2,
    color: "from-purple-500 to-pink-500",
    bgGlow: "bg-purple-500/10",
    demoLink: null,
    githubLink: "#",
    challenges: "Optimized image storage and retrieval with Supabase buckets, implemented complex filtering logic"
  },
  {
    id: 3,
    title: "Ride-Hailing Carpool System",
    description: "Collaborative ride-sharing platform that connects passengers heading in the same direction to share rides and split costs equally, making transportation more affordable and eco-friendly.",
    longDescription: "A carpooling solution that optimizes routes and matches riders based on destination and timing. Features real-time ride matching, fare splitting algorithm, and user reviews system.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Map Integration"],
    features: [
      "Real-time ride matching",
      "Equal fare splitting",
      "Route optimization",
      "User ratings",
      "Chat system",
      "Trip history"
    ],
    icon: Car,
    color: "from-green-500 to-emerald-500",
    bgGlow: "bg-green-500/10",
    demoLink: null,
    githubLink: "#",
    challenges: "Implemented complex fare calculation algorithm and real-time matching system"
  },
  {
    id: 4,
    title: "Creator Support Platform",
    description: "Patreon-style subscription platform enabling fans to support creators through monthly memberships. Integrated with Stripe for secure payment processing.",
    longDescription: "A creator economy platform that allows fans to support their favorite creators through tiered subscriptions. Features include payment processing, creator dashboards, and content management.",
    tech: ["Next.js", "Stripe API", "Supabase", "Tailwind CSS", "Webhooks", "TypeScript"],
    features: [
      "Stripe payment integration",
      "Subscription tiers",
      "Creator dashboard",
      "Payment history",
      "Webhook handling",
      "User profiles"
    ],
    icon: Heart,
    color: "from-red-500 to-pink-500",
    bgGlow: "bg-red-500/10",
    demoLink: null,
    githubLink: "#",
    challenges: "Integrated Stripe webhooks for payment confirmation, implemented subscription management"
  }
];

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

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const openModal = (id: number) => {
    setSelectedProject(id);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    document.body.style.overflow = 'auto';
  };

  const selectedProjectData = projects.find(p => p.id === selectedProject);

  return (
    <section id="projects" className="relative py-24 bg-black overflow-hidden">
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
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A showcase of my recent work, demonstrating expertise in full-stack development,
            modern frameworks, and innovative solutions.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={fadeInUp}
              className="group relative"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`} />
              
              <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
                {/* Icon and Title */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} bg-opacity-10`}>
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex gap-2">
                    
                    <button
                      onClick={() => openModal(project.id)}
                      className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4 text-gray-400 hover:text-white" />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span 
                      key={tech}
                      className="px-2 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-800 text-gray-300">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Features Preview */}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Code2 className="w-3 h-3" />
                    <span>{project.features.length} features</span>
                  </div>
                  <button 
                    onClick={() => openModal(project.id)}
                    className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1"
                  >
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>

                
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Details Modal */}
      {showModal && selectedProjectData && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
        >
          <motion.div 
            className="relative bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Content */}
            <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl bg-gradient-to-br ${selectedProjectData.color}`}>
                  <selectedProjectData.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedProjectData.title}</h3>
              </div>
              <button
                onClick={closeModal}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Description */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Overview</h4>
                <p className="text-gray-300 leading-relaxed">{selectedProjectData.longDescription}</p>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProjectData.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1.5 rounded-full bg-gray-800 text-gray-300 text-sm border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Key Features</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {selectedProjectData.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-gray-300">
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Challenges & Solutions */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-2">Challenges & Solutions</h4>
                <p className="text-gray-300 leading-relaxed">{selectedProjectData.challenges}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                {selectedProjectData.demoLink ? (
                  <a 
                    href={selectedProjectData.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all text-center"
                  >
                    View Live Demo
                  </a>
                ) : (
                  <div className="flex-1 px-6 py-3 bg-gray-800 text-gray-400 rounded-xl font-medium text-center cursor-not-allowed">
                    Demo Coming Soon
                  </div>
                )}
                {selectedProjectData.githubLink && (
                  <a 
                    href={selectedProjectData.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-all flex items-center gap-2"
                  >
                    
                    View Code
                  </a>
                )}
              </div>

              {/* Note about demo */}
              {!selectedProjectData.demoLink && (
                <p className="text-center text-sm text-gray-500">
                  Demo coming soon. Contact me for a private walkthrough!
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}