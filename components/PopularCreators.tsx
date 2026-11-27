import React from "react";

const PopularCreators = () => {
  return (
    <section
      className="mt-20 lg:mt-24 pt-4 border-t border-[#1d2035]/60"
      data-purpose="popular-creators-list"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold tracking-tight text-white">
          Popular Creators
        </h2>
        <a
          className="inline-flex items-center space-x-1 text-xs font-semibold text-brand-400 hover:text-brand-300 transition-colors"
          href="#"
        >
          <span>View all</span>
          <span className="text-sm">→</span>
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          className="bg-[#141626] border border-[#23263d] hover:border-brand-500/50 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 group"
          data-purpose="creator-card"
        >
          <div className="flex items-center space-x-3">
            <img
              alt="Code with Tahmid"
              className="w-10 h-10 rounded-full object-cover border border-[#2b2e4c]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCA4Pa_QBppS4YmXNHJT59q-sAUrhmmEw9RAxiAx_gnSZaEz0NPf4hNapJAL6Ut38IUi-tuzFN8eWk4ZqivH1aNtPKAwyOG1GNzeawzDBnpVlJfBzIwM5SdArzOJi2kNdqXkPGuBx6cJ7tei-OUgq6jUUGITHvJipfigE9HoAaHJ-7tg5A38jCqyEJgy_T8Xd1CFPootC9WEFpg63YEqlDtSwe57xnindpesSA3D0A"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-1.5">
                <h3 className="text-sm font-semibold text-white truncate">
                  Code with Tahmid
                </h3>
                <svg
                  className="w-3.5 h-3.5 text-blue-400 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                </svg>
              </div>
              <p className="text-[11px] text-slate-400 truncate">@tahmid.dev</p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1c1f33] flex items-center justify-between text-xs">
            <span className="font-bold text-white text-[13px]">$8.2k</span>
            <span className="text-[11px] text-slate-400">732 supporters</span>
          </div>
        </div>
        <div
          className="bg-[#141626] border border-[#23263d] hover:border-brand-500/50 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 group"
          data-purpose="creator-card"
        >
          <div className="flex items-center space-x-3">
            <img
              alt="Travel with Me"
              className="w-10 h-10 rounded-full object-cover border border-[#2b2e4c]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCFDMGCNqEe0Rlz-FyFGsHZ-By-2f4_Qe1kihFHiEFMV90N8xl5U7bRATPkL2JPYhbQxB__UCE4XEyt6tGojlIO8rk3VUQZIU8jy_xrjlug_DjyHae7qr-piDgEDYmRoF1imCKb0Xd2aUVF8ppcWW1efy1K1w7wt2rDASln-Vjr9tVkXlCoxF4pnCDJQHeC_OMSFHlFt4ZmNKujP73mLiGz3yhyVByeICtvggxnwc"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-1.5">
                <h3 className="text-sm font-semibold text-white truncate">
                  Travel with Me
                </h3>
                <svg
                  className="w-3.5 h-3.5 text-blue-400 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                </svg>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                @travelwithme
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1c1f33] flex items-center justify-between text-xs">
            <span className="font-bold text-white text-[13px]">$5.1k</span>
            <span className="text-[11px] text-slate-400">412 supporters</span>
          </div>
        </div>
        <div
          className="bg-[#141626] border border-[#23263d] hover:border-brand-500/50 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 group"
          data-purpose="creator-card"
        >
          <div className="flex items-center space-x-3">
            <img
              alt="Art by Moon"
              className="w-10 h-10 rounded-full object-cover border border-[#2b2e4c]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1PTNsQP9LezWadxFKAjPPs672Tw6ORoNaYsd8XD87B0A1HEftPJuG5iYN3xqGxd7b8xpmaVy_q-u_NDwjS5YNRGX6JxzwnQE5kaNMVXto4KXc7LyB3M3CO8kWJUXaZ8HFXZxOwyqGeuXq1Yq_xsn-msDgP-qxh7YNYmgNIj_INU1FZrBsidSzj0DZcpQAbx7CzZ1l_2uqxOsId9--Z1-xfplolVdqD9V2qCtE-pc"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-1.5">
                <h3 className="text-sm font-semibold text-white truncate">
                  Art by Moon
                </h3>
                <svg
                  className="w-3.5 h-3.5 text-blue-400 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                </svg>
              </div>
              <p className="text-[11px] text-slate-400 truncate">@artbymoon</p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1c1f33] flex items-center justify-between text-xs">
            <span className="font-bold text-white text-[13px]">$3.9k</span>
            <span className="text-[11px] text-slate-400">368 supporters</span>
          </div>
        </div>
        <div
          className="bg-[#141626] border border-[#23263d] hover:border-brand-500/50 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 group"
          data-purpose="creator-card"
        >
          <div className="flex items-center space-x-3">
            <img
              alt="Tech Insights"
              className="w-10 h-10 rounded-full object-cover border border-[#2b2e4c]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeLXLmnvYbMueYQhNXbHI-xjl9HOIQBl0f2-25eTBuhQ08XRuyqQAk5KFbOwmr-_230xPjhaQUCnIMsynZ2UIVGKix71aCfZ9zvMmej8EiFUj0BAxAf4ELD65ymRB-2r3wHNbRZkLJPyzcQB0k6gkftoU8QENjelImxRkeI24KJb3V5gbTUqiql8-SwNYZEaqz4oyXvaQ2xQqGSCrUsdKhL6kCi4h_pYLCAZh5e9Y"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-1.5">
                <h3 className="text-sm font-semibold text-white truncate">
                  Tech Insights
                </h3>
                <svg
                  className="w-3.5 h-3.5 text-blue-400 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                </svg>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                @techinsights
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1c1f33] flex items-center justify-between text-xs">
            <span className="font-bold text-white text-[13px]">$7.4k</span>
            <span className="text-[11px] text-slate-400">521 supporters</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularCreators;
