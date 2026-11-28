"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const AppreciationCard = () => {
  const [particles, setParticles] = useState<{x: number; y: number; velocityX: number; velocityY: number}[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => [...prev, {
        x: Math.random() * 140,
        y: Math.random() * 140,
        velocityX: (Math.random() - 0.5) * 0.5,
        velocityY: (Math.random() - 0.5) * 0.5,
      }]);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const particleNodes = useRef<SVGCircleElement[]>([]);

  const handleMouseEnter = () => {
    setParticles(prev => []);
  };

  return (
    <motion.div
      className="lg:col-span-4 rounded-2xl bg-[#141523] border p-7 shadow-lg flex flex-col items-center justify-center text-center relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600/10 blur-3xl rounded-full pointer-events-none"
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          initial={{ rotate: 0, scale: 0.5 }}
          whileInView={{ rotate: 360, scale: 1 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-0 rounded-full bg-blue-600/20 blur-xl" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ rotate: -10, x: -30 }}
        whileInView={{ rotate: 0, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-36 h-36 flex items-center justify-center my-3"
      >
        <svg
          className="w-32 h-32"
          fill="none"
          viewBox="0 0 140 140"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="cupGrad"
              x1="30"
              x2="95"
              y1="55"
              y2="120"
            >
              <stop offset="0%" stopColor="#b49aff"></stop>
              <stop offset="100%" stopColor="#7c3aed"></stop>
            </linearGradient>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="heartSteamGrad"
              x1="50"
              x2="80"
              y1="20"
              y2="50"
            >
              <stop offset="0%" stopColor="#ffd5e5"></stop>
              <stop offset="100%" stopColor="#f472b6"></stop>
            </linearGradient>
          </defs>
          <path
            d="M22 62L24 57L29 55L24 53L22 48L20 53L15 55L20 57L22 62Z"
            fill="#d8b4fe"
            opacity="0.8"
          ></path>
          <path
            d="M112 45L113.5 41L118 39.5L113.5 38L112 34L110.5 38L106 39.5L110.5 41L112 45Z"
            fill="#c084fc"
            opacity="0.9"
          ></path>
          <circle cx="118" cy="68" fill="#d8b4fe" opacity="0.7" r="2"></circle>
          <path
            d="M92 68H104C111.732 68 118 74.268 118 82C118 89.732 111.732 96 104 96H92"
            stroke="#8b5cf6"
            stroke-linecap="round"
            stroke-width="7"
          ></path>
          <rect
            fill="url(#cupGrad)"
            height="54"
            rx="16"
            width="68"
            x="28"
            y="58"
          ></rect>
          <ellipse
            cx="62"
            cy="58"
            fill="#ddd6pe"
            opacity="0.4"
            rx="34"
            ry="7"
          ></ellipse>
          <path
            d="M62 90C62 90 53 84.5 53 78.5C53 75.5 55.4 73 58.4 73C60.2 73 61.8 74 62 75.5C62.2 74 63.8 73 65.6 73C68.6 73 71 75.5 71 78.5C71 84.5 62 90 62 90Z"
            fill="#ffffff"
            opacity="0.95"
          ></path>
          <path
            d="M62 44C62 44 48 33.5 48 22C48 16.5 52.5 12 58 12C61.3 12 64.2 13.8 65.5 16.5C66.8 13.8 69.7 12 73 12C78.5 12 83 16.5 83 22C83 33.5 62 44 62 44Z"
            fill="url(#heartSteamGrad)"
          ></path>
          <path
            d="M43 38C41 33 44 28 47 26"
            opacity="0.6"
            stroke="#c084fc"
            stroke-linecap="round"
            stroke-width="2.5"
          ></path>
          <path
            d="M83 38C85 33 82 28 79 26"
            opacity="0.6"
            stroke="#c084fc"
            stroke-linecap="round"
            stroke-width="2.5"
          ></path>
        </svg>
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        className="text-base sm:text-lg font-bold text-white tracking-tight mt-2 max-w-50"
      >
        Every tip means a lot to me! 💜
      </motion.h3>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        className="mt-4 flex items-center justify-center text-blue-500"
      >
        <svg className="w-24 h-5" fill="none" viewBox="0 0 100 20">
          <path
            d="M4 14C18 3 32 17 48 8C64 -1 78 15 96 6"
            stroke="#8b5cf6"
            stroke-linecap="round"
            stroke-width="3"
          ></path>
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none"
      >
        {particles.map((particle, i) => (
          <motion.circle
            key={i}
            cx={particle.x}
            cy={particle.y}
            r="2"
            fill="#a78bfa"
            style={{ opacity: 0.5 }}
            animate={{
              cx: particle.x + particle.velocityX * 20,
              cy: particle.y + particle.velocityY * 20,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default AppreciationCard;