
const HowItWorks = () => {
  return (
    <section
      className="pt-6"
      data-purpose="how-it-works-section"
      id="how-it-works"
    >
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center space-x-2 bg-[#1d1b32] border border-[#2f2b4e] rounded-full px-3.5 py-1 mb-3">
          <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest">
            Simple Process
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          How It Works
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Start supporting or receiving support in three simple steps.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        <div className="relative bg-[#141626] border border-[#23263d] hover:border-brand-500/40 rounded-3xl p-7 transition-all duration-200 group">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform">
            <span className="text-lg font-bold">01</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2.5">
            Discover your favorite creator
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Explore curated lists, search by niche, or find creators directly
            via their personal link-in-bio pages.
          </p>
          <div className="mt-6 flex items-center text-xs font-semibold text-brand-400">
            <span>Step 1 of 3</span>
            <span className="ml-2">→</span>
          </div>
        </div>
        <div className="relative bg-[#141626] border border-[#23263d] hover:border-brand-500/40 rounded-3xl p-7 transition-all duration-200 group">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform">
            <span className="text-lg font-bold">02</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2.5">
            Choose how you want to support
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Send a quick one-time tip or subscribe to predictable monthly
            recurring support with exclusive perks.
          </p>
          <div className="mt-6 flex items-center text-xs font-semibold text-brand-400">
            <span>Step 2 of 3</span>
            <span className="ml-2">→</span>
          </div>
        </div>
        <div className="relative bg-[#141626] border border-[#23263d] hover:border-brand-500/40 rounded-3xl p-7 transition-all duration-200 group">
          <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform">
            <span className="text-lg font-bold">03</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2.5">
            Make someone's day
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Leave a personal warm note, get direct creator updates, and feel
            great fueling their next big project.
          </p>
          <div className="mt-6 flex items-center text-xs font-semibold text-brand-400">
            <span>Step 3 of 3</span>
            <span className="ml-2">✓</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
