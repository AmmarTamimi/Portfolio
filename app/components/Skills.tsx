"use client";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiCplusplus,
  SiC,
  SiMongodb,
  SiSupabase,
  SiPostgresql,
  SiPrisma,
  SiGit,
} from "react-icons/si";

// Dynamically import Spline with SSR disabled
const Spline = dynamic(
  () => import("@splinetool/react-spline").then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-r from-purple-500 to-pink-500 animate-pulse" />
          <p className="text-gray-400 text-sm">Loading 3D Robot...</p>
        </div>
      </div>
    ),
  },
);

// Tech stack data with proper icons - all icons white except Next.js
const techStack = [
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
    bgGradient: "from-gray-700 to-gray-900",
    iconBg: "bg-gray-800",
  },
  {
    name: "React",
    icon: SiReact,
    color: "#ffffff",
    bgGradient: "from-cyan-500 to-blue-500",
    iconBg: "",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "#ffffff",
    bgGradient: "from-blue-600 to-blue-400",
    iconBg: "",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#ffffff",
    bgGradient: "from-yellow-400 to-yellow-500",
    iconBg: "",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#ffffff",
    bgGradient: "from-cyan-500 to-teal-400",
    iconBg: "",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "#ffffff",
    bgGradient: "from-green-500 to-green-600",
    iconBg: "",
  },
  {
    name: "C++",
    icon: SiCplusplus,
    color: "#ffffff",
    bgGradient: "from-blue-700 to-blue-500",
    iconBg: "",
  },
  {
    name: "C",
    icon: SiC,
    color: "#ffffff",
    bgGradient: "from-gray-400 to-gray-500",
    iconBg: "",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "#ffffff",
    bgGradient: "from-green-600 to-green-400",
    iconBg: "",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "#ffffff",
    bgGradient: "from-green-400 to-emerald-500",
    iconBg: "",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#ffffff",
    bgGradient: "from-blue-800 to-blue-600",
    iconBg: "",
  },
  {
    name: "Prisma",
    icon: SiPrisma,
    color: "#ffffff",
    bgGradient: "from-gray-700 to-gray-600",
    iconBg: "",
  },
  {
    name: "Git",
    icon: SiGit,
    color: "#ffffff",
    bgGradient: "from-orange-500 to-red-500",
    iconBg: "",
  },
];

// Random positions for irregular layout - CLOSER TOGETHER
const getRandomPosition = (index: number) => {
  const positions = [
    { top: "5%", left: "5%" },
    { top: "2%", left: "35%" },
    { top: "10%", left: "65%" },
    { top: "20%", left: "20%" },
    { top: "25%", left: "55%" },
    { top: "35%", left: "40%" },
    { top: "40%", left: "75%" },
    { top: "45%", left: "15%" },
    { top: "50%", left: "50%" },
    { top: "55%", left: "30%" },
    { top: "60%", left: "70%" },
    { top: "65%", left: "10%" },
    { top: "70%", left: "45%" },
    { top: "75%", left: "60%" },
  ];
  return positions[index % positions.length];
};

// Random sizes for variety - SMALLER
const getRandomSize = (index: number) => {
  const sizes = [60, 70, 65, 75, 68, 72, 62, 78];
  return sizes[index % sizes.length];
};

// Random animation delays and durations
const getRandomAnimation = (index: number) => {
  const durations = [4, 5, 6, 4.5, 5.5, 6.5];
  const delays = [0, 0.5, 1, 1.5, 2];
  return {
    duration: durations[index % durations.length],
    delay: delays[index % delays.length],
    yRange: [0, -20, 0, 20, 0],
    xRange: [0, 15, 0, -15, 0],
  };
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 bg-black overflow-hidden min-h-screen"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-linear-to-t from-purple-950/5 via-transparent to-transparent" />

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
            My{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-400">
              Tech Stack
            </span>
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Technologies and tools I work with to build amazing digital
            experiences
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Spline 3D Robot */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center"
          >
            <div className="relative w-full max-w-lg aspect-square">
              {/* Spline Robot Component */}
              <div className="w-full h-full rounded-2xl overflow-hidden">
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-purple-500/10 to-pink-500/10 rounded-2xl">
                      <div className="text-center">
                        <div className="size-20 mx-auto mb-4 rounded-full bg-linear-to-r from-purple-500 to-pink-500 animate-pulse" />
                        <p className="text-gray-400">Loading 3D Robot...</p>
                      </div>
                    </div>
                  }
                >
                  <Spline scene="https://prod.spline.design/CuPrBn8jBHiqd6P5/scene.splinecode" />
                </Suspense>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-4 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl -z-10" />
            </div>
          </motion.div>

          {/* Right Side - Irregular Floating Bubbles */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative min-h-125"
          >
            {techStack.map((tech, index) => {
              const position = getRandomPosition(index);
              const size = getRandomSize(index);
              const animation = getRandomAnimation(index);

              return (
                <motion.div
                  key={tech.name}
                  className="absolute cursor-pointer group"
                  style={{
                    top: position.top,
                    left: position.left,
                    width: size,
                    height: size,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.15 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 150,
                  }}
                  animate={{
                    y: animation.yRange,
                    x: animation.xRange,
                    transition: {
                      y: {
                        duration: animation.duration,
                        delay: animation.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      x: {
                        duration: animation.duration + 1,
                        delay: animation.delay + 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    },
                  }}
                >
                  {/* Circular Bubble */}
                  <div
                    className={`
                    relative w-full h-full rounded-full
                    bg-linear-to-br ${tech.bgGradient}
                    backdrop-blur-sm
                    border-2 border-white/20
                    shadow-2xl
                    flex items-center justify-center
                    transition-all duration-300
                    group-hover:border-purple-500/50
                    group-hover:shadow-purple-500/25
                    ${tech.name === "Next.js" ? "bg-gray-800" : ""}
                  `}
                  >
                    {/* Inner Glow */}
                    <div className="absolute inset-2 rounded-full bg-white/5" />

                    {/* Icon - White color for all except Next.js gets special styling */}
                    {tech.name === "Next.js" ? (
                      <div className="relative z-10 bg-gray-800 p-1 rounded-lg">
                        <tech.icon
                          style={{
                            color: "#ffffff",
                            width: `${size * 0.4}px`,
                            height: `${size * 0.4}px`,
                          }}
                        />
                      </div>
                    ) : (
                      <tech.icon
                        className="relative z-10"
                        style={{
                          color: tech.color,
                          width: `${size * 0.4}px`,
                          height: `${size * 0.4}px`,
                        }}
                      />
                    )}

                    {/* Tooltip on hover */}
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-medium text-white bg-gray-900/90 rounded-md backdrop-blur-sm border border-purple-500/30">
                        {tech.name}
                      </span>
                    </div>

                    {/* Pulsing ring effect */}
                    <div className="absolute inset-0 rounded-full border-2 border-purple-500/0 group-hover:border-purple-500/50 transition-all duration-300 animate-pulse" />
                  </div>

                  {/* Floating particles around bubble */}
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping" />
                  <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping delay-150" />
                  <div className="absolute top-1/2 -right-2 w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
                </motion.div>
              );
            })}

            {/* Center glow effect */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
