import React from "react";

const FeatureCard = () => {
  return (
    <div className="bg-[#141626] border border-[#23263d] hover:border-brand-500/35 rounded-3xl p-8 relative overflow-hidden group transition-all duration-200">
      <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-brand-400 mb-5">
        <svg
          className="w-5 h-5 text-brand-400"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <h3 className="text-xl font-bold text-white mb-2">One-time tips</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5">
        Flexible, friction-free tipping with preset amounts ($5, $10, $25, $50)
        or custom donations. Back creators in less than 30 seconds with Apple
        Pay, Google Pay, or Card.
      </p>
      <div className="flex items-center space-x-2">
        <span className="text-xs font-medium px-3 py-1 bg-[#1c1d30] text-purple-300 rounded-lg border border-[#2d2e48]">
          $5
        </span>
        <span className="text-xs font-medium px-3 py-1 bg-[#1c1d30] text-purple-300 rounded-lg border border-[#2d2e48]">
          $10
        </span>
        <span className="text-xs font-medium px-3 py-1 bg-brand-600/30 text-brand-300 rounded-lg border border-brand-500/40 font-semibold">
          $25
        </span>
        <span className="text-xs font-medium px-3 py-1 bg-[#1c1d30] text-purple-300 rounded-lg border border-[#2d2e48]">
          $50
        </span>
        <span className="text-xs font-medium px-3 py-1 bg-[#1c1d30] text-slate-400 rounded-lg border border-[#2d2e48]">
          Custom
        </span>
      </div>
    </div>
  );
};

export default FeatureCard;
