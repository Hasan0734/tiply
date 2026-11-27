import React from "react";

const FinalCTASection = () => {
  return (
    <section
      className="relative rounded-3xl overflow-hidden border border-brand-500/30 p-8 sm:p-14 text-center bg-linear-to-b from-[#1b1734] via-[#141525] to-[#0e101b] shadow-2xl"
      data-purpose="final-call-to-action"
    >
      <div className="absolute inset-0 bg-radial from-brand-500/20 via-transparent to-transparent pointer-events-none"></div>
      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-1.5 bg-brand-500/15 border border-brand-500/30 text-brand-300 text-xs font-semibold px-3.5 py-1 rounded-full">
          <span>✦ Start your journey today</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Ready to start supporting or earn from your craft?
        </h2>
        <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Join thousands of creators building sustainable independence with
          their most dedicated fans.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <a
            className="inline-flex items-center space-x-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold px-8 py-3.5 rounded-full shadow-xl shadow-purple-900/50 hover:shadow-purple-700/60 transition-all duration-200 transform hover:-translate-y-0.5"
            href="#"
          >
            <span>Create Your Page</span>
            <span className="text-base">→</span>
          </a>
          <a
            className="inline-flex items-center bg-[#1c1d30] hover:bg-[#252742] text-slate-200 border border-[#313454] text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-200"
            href="#creators"
          >
            Browse Creators
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
