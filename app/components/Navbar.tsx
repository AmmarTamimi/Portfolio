"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Lordicon from "./Lordicon";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const navVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-gray-800"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between border-b border-gray-800">
        {/* Logo with fade-in */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/"
            className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          >
            Portfolio
          </Link>
        </motion.div>

        {/* Navigation Links with stagger animation */}
        <motion.div
          className="hidden md:flex items-center gap-8"
          variants={navVariants}
        >
          {navItems.map((item) => (
            <motion.div
              key={item.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={item.href}
                className={`text-gray-300 hover:text-white transition-colors relative group ${
                  activeSection === item.href ? "text-purple-400" : ""
                }`}
              >
                {item.name}
                {/* Underline animation */}
                <motion.span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"
                  whileHover={{ width: "100%" }}
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Get in Touch Button with Rotating Gradient Border */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group"
        >
          {/* Rotating gradient border */}
          <div
            className="absolute -inset-0.5 rounded-full bg-linear-to-r from-purple-500 via-pink-500 to-purple-500 animate-spin-slow opacity-75 group-hover:opacity-100"
            style={{ filter: "blur(8px)" }}
          />

          {/* Static border for smoothness */}
          <div className="absolute -inset-0.5 rounded-full bg-linear-to-r from-purple-500 via-pink-500 to-purple-500 opacity-50" />

          {/* Button content - transparent inside */}
          <button className="relative flex items-center justify-center gap-2 px-6 py-2.5 bg-black/60 backdrop-blur-sm text-white rounded-full border border-purple-500/30 hover:border-purple-500/50 transition-all group z-10">
            <span>Get in Touch</span>
            <motion.div
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="flex items-center"
            ></motion.div>
          </button>
        </motion.div>
      </div>
    </motion.nav>
  );
}
