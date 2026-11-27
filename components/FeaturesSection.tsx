const FeaturesSection = () => {
  return (
    <section className="pt-6" data-purpose="features-overview" id="features">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center space-x-2 bg-[#1d1b32] border border-[#2f2b4e] rounded-full px-3.5 py-1 mb-3">
          <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest">
            Why Tiply
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Everything you need to support &amp; grow
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-3">
          Tailored tools built specifically for passionate creators and their
          most loyal backers.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            Flexible, friction-free tipping with preset amounts ($5, $10, $25,
            $50) or custom donations. Back creators in less than 30 seconds with
            Apple Pay, Google Pay, or Card.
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
        <div className="bg-[#141626] border border-[#23263d] hover:border-brand-500/35 rounded-3xl p-8 relative overflow-hidden group transition-all duration-200">
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-brand-400 mb-5">
            <svg
              className="w-5 h-5 text-brand-400"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Monthly support</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-5">
            Predictable recurring backing for your favorite creators. Unlock
            member-only posts, badge recognition in streams, and direct
            community access.
          </p>
          <div className="flex items-center space-x-3 text-xs text-slate-300">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Recurring auto-billing</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-400"></span>
              <span>Patron badge perks</span>
            </span>
          </div>
        </div>
        <div className="bg-[#141626] border border-[#23263d] hover:border-brand-500/35 rounded-3xl p-8 relative overflow-hidden group transition-all duration-200">
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-brand-400 mb-5">
            <svg
              className="w-5 h-5 text-brand-400"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Simple creator pages
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-5">
            Sleek, bio-ready personal link-in-bio pages designed to convert
            social viewers into dedicated supporters without bloated friction or
            code.
          </p>
          <div className="inline-flex items-center space-x-2 text-xs font-mono bg-[#191b2c] px-3 py-1.5 rounded-lg border border-[#272a44] text-purple-300">
            <span>tiply.me/yourname</span>
            <span className="text-[10px] bg-brand-600/30 text-brand-300 px-1.5 py-0.2 rounded font-sans">
              Ready
            </span>
          </div>
        </div>
        <div className="bg-[#141626] border border-[#23263d] hover:border-brand-500/35 rounded-3xl p-8 relative overflow-hidden group transition-all duration-200">
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-brand-400 mb-5">
            <svg
              className="w-5 h-5 text-brand-400"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Transparent tip history
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-5">
            Real-time analytics, instant payout visibility, and direct donor
            appreciation messages organized neatly inside your creator console.
          </p>
          <div className="flex items-center space-x-4 text-xs text-slate-300">
            <span className="flex items-center text-emerald-400 font-semibold">
              ⚡ Instant Stripe Payouts
            </span>
            <span className="text-slate-400">0% hidden fees</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
