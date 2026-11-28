"use client";

import { motion } from "framer-motion";

const creators = [
  {
    id: 1,
    name: "Code with Tahmid",
    handle: "@tahmid.dev",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCA4Pa_QBppS4YmXNHJT59q-sAUrhmmEw9RAxiAx_gnSZaEz0NPf4hNapJAL6Ut38IUi-tuzFN8eWk4ZqivH1aNtPKAwyOG1GNzeawzDBnpVlJfBzIwM5SdArzOJi2kNdqXkPGuBx6cJ7tei-OUgq6jUUGITHvJipfigE9HoAaHJ-7tg5A38jCqyEJgy_T8Xd1CFPootC9WEFpg63YEqlDtSwe57xnindpesSA3D0A",
    stats: { tips: "$8.2k", supporters: "732 supporters" },
  },
  {
    id: 2,
    name: "Travel with Me",
    handle: "@travelwithme",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCFDMGCNqEe0Rlz-FyFGsHZ-By-2f4_Qe1kihFHiEFMV90N8xl5U7bRATPkL2JPYhbQxB__UCE4XEyt6tGojlIO8rk3VUQZIU8jy_xrjlug_DjyHae7qr-piDgEDYmRoF1imCKb0Xd2aUVF8ppcWW1efy1K1w7wt2rDASln-Vjr9tVkXlCoxF4pnCDJQHeC_OMSFHlFt4ZmNKujP73mLiGz3yhyVByeICtvggxnwc",
    stats: { tips: "$5.1k", supporters: "412 supporters" },
  },
  {
    id: 3,
    name: "Art by Moon",
    handle: "@artbymoon",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1PTNsQP9LezWadxFKAjPPs672Tw6ORoNaYsd8XD87B0A1HEftPJuG5iYN3xqGxd7b8xpmaVy_q-u_NDwjS5YNRGX6JxzwnQE5kaNMVXto4KXc7LyB3M3CO8kWJUXaZ8HFXZxOwyqGeuXq1Yq_xsn-msDgP-qxh7YNYmgNIj_INU1FZrBsidSzj0DZcpQAbx7CzZ1l_2uqxOsId9--Z1-xfplolVdqD9V2qCtE-pc",
    stats: { tips: "$3.9k", supporters: "368 supporters" },
  },
  {
    id: 4,
    name: "Tech Insights",
    handle: "@techinsights",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeLXLmnvYbMueYQhNXbHI-xjl9HOIQBl0f2-25eTBuhQ08XRuyqQAk5KFbOwmr-_230xPjhaQUCnIMsynZ2UIVGKix71aCfZ9zvMmej8EiFUj0BAxAf4ELD65ymRB-2r3wHNbRZkLJPyzcQB0k6gkftoU8QENjelImxRkeI24KJb3V5gbTUqiql8-SwNYZEaqz4oyXvaQ2xQqGSCrUsdKhL6kCi4h_pYLCAZh5e9Y",
    stats: { tips: "$7.4k", supporters: "521 supporters" },
  },
];

const CreatorCard = ({ creator, index }: { creator: typeof creators[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
    className="bg-[#141626] border border-[#23263d] hover:border-brand-500/50 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 group"
    data-purpose="creator-card"
  >
    <div className="flex items-center space-x-3">
      <img
        alt={creator.name}
        className="w-10 h-10 rounded-full object-cover border border-[#2b2e4c]"
        src={creator.avatar}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center space-x-1.5">
          <h3 className="text-sm font-semibold text-white truncate">
            {creator.name}
          </h3>
          <svg
            className="w-3.5 h-3.5 text-blue-400 shrink-0"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
          </svg>
        </div>
        <p className="text-[11px] text-slate-400 truncate">{creator.handle}</p>
      </div>
    </div>
    <div className="mt-4 pt-3 border-t border-[#1c1f33] flex items-center justify-between text-xs">
      <span className="font-bold text-white text-[13px]">{creator.stats.tips}</span>
      <span className="text-[11px] text-slate-400">{creator.stats.supporters}</span>
    </div>
  </motion.div>
);

const PopularCreators = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="mt-20 lg:mt-24 pt-4 "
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
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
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
        {creators.map((creator, index) => (
          <CreatorCard key={creator.id} creator={creator} index={index} />
        ))}
      </motion.div>
    </motion.section>
  );
};

export default PopularCreators;