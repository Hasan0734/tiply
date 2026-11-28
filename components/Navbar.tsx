"use client"
import Link from 'next/link'
import { motion } from 'framer-motion'

const Navbar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="backdrop-blur-2xl w-full z-50 sticky top-0 py-3"
    >
      <header className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          >
            <Link className="flex items-center space-x-2 group" href="/">
              <span className="text-blue-500 text-3xl font-extrabold tracking-tighter transform group-hover:rotate-45 transition-transform duration-300">
                <svg
                  className="w-7 h-7 text-blue-500"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2a1 1 0 0 1 1 1v5.586l3.95-3.95a1 1 0 1 1 1.414 1.414L14.414 10H20a1 1 0 1 1 0 2h-5.586l3.95 3.95a1 1 0 1 1-1.414 1.414L13 13.414V19a1 1 0 1 1-2 0v-5.586l-3.95 3.95a1 1 0 0 1-1.414-1.414L9.586 12H4a1 1 0 1 1 0-2h5.586L5.636 6.05A1 1 0 0 1 7.05 4.636L11 8.586V3a1 1 0 0 1 1-1z"></path>
                </svg>
              </span>
              <span className="text-2xl font-bold tracking-tight text-white">
                Tiply
              </span>
            </Link>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300"
          >
            {['Explore', 'Creators', 'About', 'How It Works', 'Features'].map((item, index) => (
              <motion.a
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.08, ease: 'easeOut' }}
                className="hover:text-white transition-colors duration-150"
                href="#"
                whileHover={{ scale: 1.05 }}
              >
                {item}
              </motion.a>
            ))}
          </motion.nav>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="flex items-center space-x-4"
        >
          <div
            className="relative hidden sm:flex items-center"
            data-purpose="creator-search-bar"
          >
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <svg
                className="w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
            </div>
            <input
              className="bg-[#141624] border border-[#23263d] focus:border-blue-500 focus:ring-1 focus:ring-brand-500 text-xs text-slate-200 placeholder-slate-400 rounded-full pl-9 pr-12 py-2 w-56 transition-all duration-200"
              placeholder="Search creators..."
              type="text"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-[11px] font-semibold text-slate-400 border border-[#2c304d] rounded px-1.5 py-0.5 bg-[#1a1c2d]">
                ⌘K
              </span>
            </div>
          </div>
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg shadow-purple-900/30"
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign In
          </motion.a>
        </motion.div>
      </header>
    </motion.div>
  );
};

export default Navbar;
