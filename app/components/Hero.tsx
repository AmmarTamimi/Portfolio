"use client";
import { cn } from "../lib/utils";
import { Poppins } from "next/font/google";
import { DottedSurface } from "./DottedSurface";
import { Download, Mail } from "lucide-react";
import { useRef, useEffect } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import {
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  scaleIn,
} from "../lib/animations";
import { toast } from "react-toastify";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function Hero() {
  const robotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!robotRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });

    renderer.setSize(400, 400);
    renderer.setClearColor(0x000000, 0);
    robotRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const material = new THREE.MeshStandardMaterial({
      color: 0xdabfff,
      emissive: 0x4a2b6e,
      roughness: 0.3,
      metalness: 0.7,
    });
    const knot = new THREE.Mesh(geometry, material);

    const particleCount = 500;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3),
    );
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xdabfff,
      size: 0.05,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);

    scene.add(knot);
    scene.add(particles);

    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const backLight = new THREE.PointLight(0x6b46c1, 0.5);
    backLight.position.set(-2, 1, -3);
    scene.add(backLight);

    camera.position.z = 3;
    camera.position.y = 0.5;

    let time = 0;

    const animate = () => {
      requestAnimationFrame(animate);

      knot.rotation.x += 0.01;
      knot.rotation.y += 0.02;
      knot.rotation.z += 0.005;

      particles.rotation.y += 0.002;
      particles.rotation.x += 0.001;

      const scale = 1 + Math.sin(time) * 0.05;
      knot.scale.set(scale, scale, scale);

      time += 0.02;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      renderer.dispose();
      if (robotRef.current) {
        robotRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <DottedSurface className="size-full" />

      <div className="absolute inset-0 bg-linear-to-br from-black via-black/95 to-purple-950/20" />

      <div className="relative z-10 container mx-auto px-12 min-h-screen flex items-center mt-30">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Left Side - Text Content with slide-in from left */}
          <motion.div className="space-y-6" variants={fadeInLeft}>
            <div className="space-y-2">
              <motion.h3
                className="text-purple-400 text-xl md:text-2xl font-medium tracking-wide"
                variants={fadeInLeft}
              >
                Hi there!
              </motion.h3>
              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
                variants={fadeInLeft}
              >
                I'm{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400">
                  Ammar Mazher
                </span>
              </motion.h1>
              <motion.div
                className="h-2 w-20 bg-linear-to-r from-purple-400 to-pink-400 rounded-full mt-4"
                variants={scaleIn}
              />
            </div>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 font-medium"
              variants={fadeInLeft}
            >
              Software Engineer
            </motion.p>

            <motion.p
              className="text-gray-400 text-lg max-w-lg leading-relaxed"
              variants={fadeInLeft}
            >
              Building exceptional digital experiences with modern technologies.
              Passionate about creating beautiful, performant, and user-friendly
              applications.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 pt-4"
              variants={fadeInLeft}
            >
              <motion.button
                className="group px-6 py-3 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all transform hover:scale-105 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Resume
              </motion.button>

              <div className="flex gap-3 items-center">
                {/* GitHub */}
                <motion.a
                  href="https://github.com/AmmarTamimi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-900/50 backdrop-blur-sm rounded-full border border-gray-700 hover:border-purple-500 hover:bg-purple-500/10 transition-all group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                </motion.a>

                {/* LinkedIn */}
                <motion.a
                  href="https://www.linkedin.com/in/ammar-mazher-0b16a025b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-900/50 backdrop-blur-sm rounded-full border border-gray-700 hover:border-purple-500 hover:bg-purple-500/10 transition-all group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.204 0 22.225 0z" />
                  </svg>
                </motion.a>

                {/* Twitter */}
                <motion.a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-900/50 backdrop-blur-sm rounded-full border border-gray-700 hover:border-purple-500 hover:bg-purple-500/10 transition-all group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.337-11.401c0-.214-.005-.427-.015-.638A9.936 9.936 0 0024 4.59z" />
                  </svg>
                </motion.a>

                {/* Email - Copy to Clipboard with Detailed Tooltip */}
                <div className="relative group">
                  <motion.button
                    onClick={() => {
                      navigator.clipboard.writeText("ammarmazher10@gmail.com");
                      // Optional: Add toast notification
                      console.log("Email copied!");
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      window.location.href = "mailto:ammarmazher10@gmail.com";
                    }}
                    className="p-3 bg-gray-900/50 backdrop-blur-sm rounded-full border border-gray-700 hover:border-purple-500 hover:bg-purple-500/10 transition-all cursor-pointer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <Mail className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                  </motion.button>

                  {/* Detailed Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-lg">
                    <div className="flex flex-col gap-1">
                      <span>📋 Click to copy email</span>
                      <span>🖱️ Right-click to open mail app</span>
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div className="flex gap-8 pt-8" variants={fadeInLeft}>
              {[
                { value: "2+", label: "Years Experience" },
                { value: "20+", label: "Projects Completed" },
                { value: "10+", label: "Happy Clients" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - 3D Model with scale-in animation */}
          <motion.div
            className="flex justify-center items-center"
            variants={scaleIn}
            initial="initial"
            animate="animate"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-purple-500/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div ref={robotRef} className="w-100 h-100 relative z-10" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-purple-500/10 rounded-full blur-xl" />
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-pink-500/10 rounded-full blur-xl" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator with bounce animation */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-6 h-10 border-2 border-gray-700 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 bg-purple-400 rounded-full mt-2"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}
