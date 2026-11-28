"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discover your favorite creator",
    description: "Explore curated lists, search by niche, or find creators directly via their personal link-in-bio pages.",
    theme: "blue",
    accent: "#3b82f6",
    accentLight: "rgba(59, 130, 246, 0.12)",
    accentBorder: "rgba(59, 130, 246, 0.25)",
    accentGlow: "rgba(59, 130, 246, 0.15)",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    highlight: "Search & Explore",
  },
  {
    number: "02",
    title: "Choose how you want to support",
    description: "Send a quick one-time tip or subscribe to predictable monthly recurring support with exclusive perks.",
    theme: "purple",
    accent: "#a855f7",
    accentLight: "rgba(168, 85, 247, 0.12)",
    accentBorder: "rgba(168, 85, 247, 0.25)",
    accentGlow: "rgba(168, 85, 247, 0.15)",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    highlight: "Tip or Subscribe",
  },
  {
    number: "03",
    title: "Make someone's day",
    description: "Leave a personal warm note, get direct creator updates, and feel great fueling their next big project.",
    theme: "pink",
    accent: "#ec4899",
    accentLight: "rgba(236, 72, 153, 0.12)",
    accentBorder: "rgba(236, 72, 153, 0.25)",
    accentGlow: "rgba(236, 72, 153, 0.15)",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    highlight: "Connect & Grow",
  },
];

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="pt-6 relative"
      data-purpose="how-it-works-section"
      id="how-it-works"
    >
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-5 blur-3xl pointer-events-none" style={{
        background: `linear-gradient(to bottom, #3b82f633, #a855f733, #ec489933)`,
      }} />

      <div className="text-center max-w-2xl mx-auto mb-14 relative z-10">
        <div className="inline-flex items-center space-x-2 bg-[#1d1b32] border border-[#2f2b4e] rounded-full px-4 py-1.5 mb-4">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Simple Process</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
          How It Works
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-lg mx-auto leading-relaxed">
          Start supporting or receiving support in three simple steps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10" role="list">
        {steps.map((step, index) => (
          <article
            key={step.number}
            className={`group relative rounded-3xl p-7 transition-all duration-700 overflow-hidden ${
              activeStep === index
                ? "ring-2 ring-offset-2 ring-offset-[#0f0f1a]"
                : ""
            }`}
            style={{
              backgroundColor: step.accentLight,
              borderColor: step.accentBorder,
              borderWidth: "1px",
              borderStyle: "solid",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transitionDelay: `${index * 150}ms`,
              boxShadow: activeStep === index
                ? `0 25px 50px -12px rgba(0,0,0,0.4), 0 0 0 1px ${step.accentBorder}, 0 0 60px -20px ${step.accentGlow}`
                : "0 4px 20px -4px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={() => setActiveStep(index)}
            onMouseLeave={() => setActiveStep(null)}
            role="listitem"
            tabIndex={0}
            onFocus={() => setActiveStep(index)}
            onBlur={() => setActiveStep(null)}
          >
            {/* Subtle gradient overlay on hover */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `linear-gradient(135deg, ${step.accent}15 0%, transparent 60%)`,
              }}
            />

            {/* Top accent indicator */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-500 group-hover:w-1/2 pointer-events-none"
              style={{
                background: `linear-gradient(to right, transparent, ${step.accent}, transparent)`,
                borderRadius: "9999px",
              }}
            />



            {/* Step highlight badge */}
            <div className="relative z-10 mb-3">
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{
                backgroundColor: `${step.accent}20`,
                color: step.accent,
                border: `1px solid ${step.accent}40`,
              }}>
                {step.highlight}
              </span>
            </div>

            <h3 className="relative z-10 text-lg font-bold text-white mb-3 leading-snug">
              {step.title}
            </h3>
            <p className="relative z-10 text-slate-400 text-sm leading-relaxed mb-6">
              {step.description}
            </p>

            {/* Progress indicator */}

            <div className="relative z-10">
              <div className="flex items-center space-x-2 text-xs font-medium" style={{ color: step.accent }}>
                <span className="flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: step.accent }} />
                  <span>Step {step.number}</span>
                </span>
                <span aria-hidden="true">→</span>
              </div>

              {/* Subtle progress bar */}
              <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: activeStep === index ? "100%" : "33%",
                    backgroundColor: step.accent,
                    boxShadow: `0 0 8px ${step.accent}`,
                  }}
                />
              </div>
            </div>
            {/* Floating decorative element */}
            <div
              className="absolute top-4 right-4 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${step.accent}20 0%, transparent 70%)`,
                transform: "translate(20%, -20%) scale(0.8)",
              }}
            />

           
          </article>
        ))}
      </div>


    </motion.section>
  );
};

export default HowItWorks;