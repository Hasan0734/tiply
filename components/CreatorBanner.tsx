"use client";

import { Heart, Share } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const CreatorBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative w-full rounded-2xl bg-[#141523] border border-brand-cardBorder overflow-hidden shadow-xl"
    >
      <div className="absolute left-3 top-3 z-50">
        <Link
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-brand-card/80 hover:bg-[#1f2136] text-slate-300 hover:text-white text-xs font-medium border border-[#23263d] transition-all"
          href="/"
        >
          <span className="text-xs">←</span>
          <span>Back</span>
        </Link>
      </div>

      <div className="relative w-full h-56 sm:h-64 lg:h-72 overflow-hidden bg-slate-900">
        <img
          alt="Majestic twilight mountain landscape"
          className="w-full h-full object-cover object-[center_35%]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPtTsOH96W23xbQZ_dxEel_4Nia880NzMjxTvqqGNDTCb1w6t0atqQJJExge0qrQf4Ga7W4wvHunZS69e_K1YE4JOgFHwBcinlZCgu1jmbIrx69Lape-bR_-SwV1azdG9rwGCQjT0Uy0WoGPCqyQEk2buCjgXz-Hi0sLTc5EvIUo6XCvQbb8x3zfHjEG8cNFWBDR8ZmSmIXs7ynfiytwBHJ3c679TynQC1sbtyHq8"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#1e1f30] via-transparent to-transparent opacity-90"></div>
      </div>
      <div className="relative px-6 sm:px-8 pb-6 pt-0">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 -mt-16 sm:-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            <div className="relative shrink-0 w-28 h-28 sm:w-32 sm:h-32">
              <div className="w-full h-full rounded-full overflow-hidden border-3 border-dashed border-blue-900 bg-[#1a1b2a] shadow-2xl">
                <img
                  alt="Jahid Hasan"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWYnnLF5JC1GiO3CDQjoty20wDZOBf5rnqdplnQXK2EdslP_8gKh2zWPYE2NE_ImXy17MzwR-YIV4TvmfdW_hK8DKY1-DaofbzAqPIy_zzOM1eu2bUdZWMoK38P5ICOc-rBvLCVCFg3v4QR017rcFcHBFkBV7LeCaQxD4cvHWsnSB7IsLY8dd9z2kRL8uz76P0QBYOqvGL5bmCL80MJYThS7iZUPlUK0GIMDYl6gA"
                />
              </div>
              <span
                className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center border-2 border-[#141523] shadow-md"
                title="Verified Creator"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                  <path
                    clip-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    fill-rule="evenodd"
                  ></path>
                </svg>
              </span>
            </div>
            <div className="space-y-1.5 pb-1">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  Jahid Hasan
                </h1>
                <p className="text-sm font-medium text-slate-400">@jahiddev</p>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                Full-Stack Web Developer | Building amazing web experiences with
                Next.js 🚀
              </p>
              <div className="flex items-center space-x-3.5 pt-1 text-slate-400">
                <a
                  className="hover:text-white transition-colors"
                  href="#"
                  title="GitHub"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
                  </svg>
                </a>
                <a
                  className="hover:text-white transition-colors"
                  href="#"
                  title="X (Twitter)"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                  </svg>
                </a>
                <a
                  className="hover:text-white transition-colors"
                  href="#"
                  title="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                  </svg>
                </a>
                <a
                  className="hover:text-white transition-colors"
                  href="#"
                  title="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path>
                  </svg>
                </a>
                <a
                  className="hover:text-white transition-colors"
                  href="#"
                  title="Personal Website"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3 shrink-0 self-start md:self-end pb-1">
            <button
              className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-purple-900/30 transition-all cursor-pointer"
              id="header-support-btn"
              type="button"
            >
              <span className="text-xs">
                <Heart className="fill-white" />
              </span>
              <span>Support Me</span>
            </button>
            <button
              aria-label="Share profile"
              className="w-10 h-10 rounded-xl bg-[#1a1b29] hover:bg-brand-cardBorder text-slate-300 hover:text-white border border-[#282a42] flex items-center justify-center transition-colors cursor-pointer"
              id="header-share-btn"
              type="button"
            >
              <Share />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CreatorBanner;
