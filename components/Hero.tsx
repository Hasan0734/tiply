"use client"
import { motion } from "framer-motion";
import HeroCreators from "./HeroCreators";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center pt-2 pb-6"
      data-purpose="hero-content"
    >
      <motion.div className="lg:col-span-7 space-y-7">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 bg-[#1d1b32] border border-[#2f2b4e] rounded-full px-4 py-1.5 shadow-sm"
          data-purpose="support-badge"
        >
          <span className="text-sm">💖</span>
          <span className="text-xs font-medium text-slate-200 tracking-wide">
            Support the creators you love
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
        >
          Tip your <br />
          Favourite <span className="text-blue-600 brightness-125">Creators</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed"
        >
          A simple, seamless way to show your support with one-time tips and
          monthly memberships. Fuel the creativity of the artists, builders, and
          storytellers you adore.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <motion.a
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-primary-500 text-white text-sm font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-purple-900/40 hover:shadow-purple-700/50 transition-all duration-200 transform hover:-translate-y-0.5"
            href="#creators"
          >
            <span>Explore Creators</span>
            <svg
              className="w-4 h-4 ml-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </motion.a>
          <motion.a
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center bg-[#151627] hover:bg-[#1f2038] text-slate-200 hover:text-white border border-[#272a44]
             hover:border-blue-500/40 text-sm font-semibold px-7 py-3.5 rounded-full transition-all duration-200"
            href="#"
          >
            Create Your Page
          </motion.a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="pt-4 flex items-center space-x-3.5"
          data-purpose="social-proof"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.08 }}
            className="flex -space-x-2.5 overflow-hidden"
          >
            <motion.img
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyubEv3z498io6Smknj5pqN3ebwQVQoRqYOQKK1YzD0QAZWh9y4Ixj9PRZ-pjSQBz7MYaBnL93mwsYv0KEY_OqX_dyvmhoRq7yjdGtk7roLAK9Ooif6QsDCJ0tHAD8VBmTroWeL46Nj8R-iXA712hI7ifCNyCr_w4UOfo1DfHQLmb9fBTArTqhjeRyaXNjMJgQLF-EbheLQeLisZtzRud93okcz9o0Gvi1chWmYx0"
            />
            <motion.img
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVoIQKDqViPIFkz_ZeFsx1r9XnMSqW7cNiv4U0tyVHi8ceiIcNr9RYiyCPtM00e9FS7MQX9_JikJ7j7F7P4ToQN6P8RYuYw2d-Nvg4PZ_d6B4WZn5yZKd8UytD3OXIcEcNYVcgDFIn_n-B0YLFgDsD5lQJXxKqDmMd0AL1ZdfF5tBbENJB7s9DlyTMV0UdLqIQduJqe1m9EQ2psYXd0eP-iA_OfT8AWC9u4J2aeig"
            />
            <motion.img
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEXnyjiJGcfXJsz-bSixYMzku68tzbqH6Rk1YfSscUaxRhh8TW_nJOgboWsyCruLgh7EiJAmtM9N7oXRizt57WSx5lYvL2rpTnN9Yo3dzeh_WhwdGkps-kvUGeQzzxqTqzUINTeCy-A8mRQI5QK7JYLCERz9PTQXJL5DhmzDRWkDF4Ej9b7xqnzcUMwoznJxT_DDv-2xDmseYSbgeWxvd7BRAzapuxeKXqioCgvv8"
            />
            <motion.img
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqfINQWeIIG7bcSb8G8xkrJJA6K2ucMw0hSJdC6SVPLVPFSfqBeknJIrAIW2jNxU1VPdbn5ky197YnWKAi7KYl9S5Dh3LXr3GQuPMFDbGbu2BBRs6CilbzyPB29CkPJWFB-g7g-ult0haX8U4h5aw8JRa2rBoxiXgoO6Bojt7PwAUPloTmdR3MNTjKJTL3rtyFNPcl3M0AWLcJSuQ25DUOyA8sjGFE_ff8KJaB02E"
            />
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-xs font-normal text-slate-400"
          >
            Trusted by
            <strong className="font-semibold text-slate-200">
              10K+ supporters
            </strong>
          </motion.span>
        </motion.div>
      </motion.div>

        <HeroCreators />

    </motion.section>
  );
};

export default Hero;
