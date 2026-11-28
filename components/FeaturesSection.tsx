"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const features = [
  {
    id: "1",
    title: "One-time tips",
    description:
      "Flexible, friction-free tipping with preset amounts ($5, $10, $25, $50) or custom donations. Back creators in less than 30 seconds with Apple Pay, Google Pay, or Card.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    accent: "#3b82f6",
    accentLight: "rgba(59, 130, 246, 0.1)",
    accentBorder: "rgba(59, 130, 246, 0.2)",
    accentGlow: "rgba(59, 130, 246, 0.15)",
    badgeLabel: "Most used",
    badgeVariant: "primary",
    bottomContent: (
      <div className="flex items-center space-x-2 flex-wrap">
        <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#1c1d30] border border-[#2d2e48] text-slate-300">
          $5
        </span>
        <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#1c1d30] border border-[#2d2e48] text-slate-300">
          $10
        </span>
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-lg border"
          style={{
            backgroundColor: "rgba(59, 130, 246, 0.2)",
            borderColor: "rgba(59, 130, 246, 0.4)",
            color: "#93c5fd",
          }}
        >
          $25
        </span>
        <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#1c1d30] border border-[#2d2e48] text-slate-300">
          $50
        </span>
        <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#1c1d30] border border-[#2d2e48] text-slate-500">
          Custom
        </span>
      </div>
    ),
  },
  {
    id: "2",
    title: "Monthly support",
    description:
      "Predictable recurring backing for your favorite creators. Unlock member-only posts, badge recognition in streams, and direct community access.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    accent: "#a855f7",
    accentLight: "rgba(168, 85, 247, 0.1)",
    accentBorder: "rgba(168, 85, 247, 0.2)",
    accentGlow: "rgba(168, 85, 247, 0.15)",
    badgeLabel: "For creators",
    badgeVariant: "secondary",
    bottomContent: (
      <div className="flex items-center space-x-4 text-xs text-slate-300">
        <span className="flex items-center space-x-1.5">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#10b981" }}
          />
          <span>Recurring auto-billing</span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#a855f7" }}
          />
          <span>Patron badge perks</span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#f59e0b" }}
          />
          <span>Exclusive content</span>
        </span>
      </div>
    ),
  },
  {
    id: "3",
    title: "Simple creator pages",
    description:
      "Sleek, bio-ready personal link-in-bio pages designed to convert social viewers into dedicated supporters without bloated friction or code.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    accent: "#ec4899",
    accentLight: "rgba(236, 72, 153, 0.1)",
    accentBorder: "rgba(236, 72, 153, 0.2)",
    accentGlow: "rgba(236, 72, 153, 0.15)",
    badgeLabel: "New",
    badgeVariant: "accent",
    bottomContent: (
      <div className="inline-flex items-center space-x-2 text-xs font-mono">
        <span
          className="bg-[#191b2c] px-3 py-1.5 rounded-lg border text-green-400"
          style={{ borderColor: "#272a44" }}
        >
          tiply.me/username
        </span>
        <span
          className="text-[10px] font-sans px-2 py-1 rounded bg-blue-600/30 text-blue-300 border"
          style={{ borderColor: "rgba(59, 130, 246, 0.4)" }}
        >
          Ready
        </span>
      </div>
    ),
  },
  {
    id: "4",
    title: "Transparent tip history",
    description:
      "Real-time analytics, instant payout visibility, and direct donor appreciation messages organized neatly inside your creator console.",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    accent: "#f97316",
    accentLight: "rgba(249, 115, 22, 0.1)",
    accentBorder: "rgba(249, 115, 22, 0.2)",
    accentGlow: "rgba(249, 115, 22, 0.15)",
    badgeLabel: "Analytics",
    badgeVariant: "outline",
    bottomContent: (
      <div className="flex items-center space-x-4 text-xs">
        <span className="flex items-center text-emerald-400 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5" />
          Instant Stripe Payouts
        </span>
        <span className="text-slate-400 flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
          0% hidden fees
        </span>
      </div>
    ),
  },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);

  const getBadgeStyles = (variant: string) => {
    const base = "text-[10px] font-semibold px-2.5 py-1 rounded-full";
    switch (variant) {
      case "primary":
        return `${base} bg-blue-600/30 text-blue-300 border border-blue-500/40`;
      case "secondary":
        return `${base} bg-purple-600/30 text-purple-300 border border-purple-500/40`;
      case "accent":
        return `${base} bg-pink-600/30 text-pink-300 border border-pink-500/40`;
      case "outline":
        return `${base} bg-transparent text-slate-300 border border-slate-600`;
      default:
        return `${base} bg-[#1c1d30] text-slate-300 border border-[#2d2e48]`;
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="relative group rounded-3xl p-8 transition-all duration-500 overflow-hidden"
      role="listitem"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{
        backgroundColor: "#141626",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor:
          hovered
            ? feature.accentBorder
            : "rgba(35, 38, 61, 1)",
        boxShadow:
          hovered
            ? `0 25px 50px -12px rgba(0,0,0,0.4), 0 0 0 1px ${feature.accentBorder}, 0 0 60px -20px ${feature.accentGlow}`
            : "0 4px 20px -4px rgba(0,0,0,0.3)",
      }}
    >
      {/* Animated background gradient on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${feature.accent}10 0%, transparent 50%)`,
        }}
      />

      {/* Top accent bar */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-500 group-hover:w-3/4 pointer-events-none"
        style={{
          background: `linear-gradient(to right, transparent, ${feature.accent}, transparent)`,
          borderRadius: "9999px",
        }}
      />

      <div className="flex justify-between">
        {/* Icon container with depth */}
        <div className="relative z-10 mb-6">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 relative overflow-hidden"
            style={{
              backgroundColor: feature.accentLight,
              border: `1px solid ${feature.accentBorder}`,
            }}
          >
            {/* Subtle shine effect */}
            <div
              className="absolute inset-0 -translate-x-full skew-x-12 transition-transform duration-700 group-hover:translate-x-full"
              style={{
                background: `linear-gradient(to right, transparent, ${feature.accent}40, transparent)`,
              }}
            />
            <span style={{ color: feature.accent }}>{feature.icon}</span>
          </div>
        </div>

        {/* Badge */}
        <div className="relative z-10 mb-4">
          <span className={getBadgeStyles(feature.badgeVariant)}>
            {feature.badgeLabel}
          </span>
        </div>
      </div>

      <h3 className="relative z-10 text-xl font-bold text-white mb-3 leading-snug">
        {feature.title}
      </h3>
      <p className="relative z-10 text-slate-400 text-sm leading-relaxed mb-6">
        {feature.description}
      </p>

      {/* Bottom content */}
      {feature.bottomContent && (
        <div
          className="relative z-10 pt-4 border-t transition-opacity duration-300"
          style={{ borderColor: "rgba(35, 38, 61, 0.5)" }}
        >
          {feature.bottomContent}
        </div>
      )}

      {/* Floating decorative element */}
      <div
        className="absolute bottom-4 right-4 w-20 h-20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${feature.accent}15 0%, transparent 70%)`,
          transform: "translate(30%, 30%) scale(0.7)",
        }}
      />

      {/* Corner accent dots */}
      <div className="absolute top-4 right-4 flex space-x-1 pointer-events-none">
        <div
          className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100"
          style={{ backgroundColor: feature.accent }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200"
          style={{ backgroundColor: feature.accent }}
        />
      </div>
    </motion.article>
  );
};

const FeaturesSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="pt-6"
      data-purpose="features-overview"
      id="features"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <div className="inline-flex items-center space-x-2 bg-[#1d1b32] border border-[#2f2b4e] rounded-full px-4 py-1.5 mb-4">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
            Why Tiply
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
          Everything you need to support & grow
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-lg mx-auto leading-relaxed">
          Tailored tools built specifically for passionate creators and their
          most loyal backers.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        role="list"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} feature={feature} index={index} />
        ))}
      </motion.div>
    </motion.section>
  );
};

export default FeaturesSection;