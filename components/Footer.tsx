"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Footer = () => {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative z-20 border-t border-[#1c1f33] bg-brand-dark/90 backdrop-blur-md pt-16 pb-12"
      data-purpose="site-footer"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#1c1f33]">
          <div className="lg:col-span-2 space-y-4">
            <Link className="flex items-center space-x-2.5 group" href="/">
              <span className="text-blue-500 text-2xl font-extrabold">
                <svg
                  className="w-6 h-6 text-blue-500"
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
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Empowering creative independence worldwide. Simple support, direct
              connections, and honest relationships.
            </p>
            <div className="pt-2">
              <p className="text-xs text-slate-500">
                © {year} Tiply Inc. All rights reserved.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a
                  className="hover:text-white transition-colors"
                  href="#creators"
                >
                  Explore Creators
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors"
                  href="#features"
                >
                  Features
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Pricing
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Mobile App
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Changelog
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Creator Handbook
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Help Center
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Community
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  API Docs
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Terms of Service
                </a>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="#">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Connect
            </h4>
            <p className="text-xs text-slate-400">
              Follow our team and latest creator milestones.
            </p>
            <div className="flex items-center space-x-2.5 pt-2">
              <a
                aria-label="X Twitter"
                className="w-9 h-9 rounded-xl bg-[#171828] border border-[#262842] flex items-center justify-center text-slate-300 hover:text-white hover:border-brand-500 transition-colors"
                href="#"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                </svg>
              </a>
              <a
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-[#171828] border border-[#262842] flex items-center justify-center text-slate-300 hover:text-white hover:border-brand-500 transition-colors"
                href="#"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path>
                </svg>
              </a>
              <a
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-[#171828] border border-[#262842] flex items-center justify-center text-slate-300 hover:text-white hover:border-brand-500 transition-colors"
                href="#"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                </svg>
              </a>
              <a
                aria-label="Discord"
                className="w-9 h-9 rounded-xl bg-[#171828] border border-[#262842] flex items-center justify-center text-slate-300 hover:text-white hover:border-brand-500 transition-colors"
                href="#"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"></path>
                </svg>
              </a>
              <a
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-[#171828] border border-[#262842] flex items-center justify-center text-slate-300 hover:text-white hover:border-brand-500 transition-colors"
                href="#"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>Crafted with love for independent creators around the world.</p>
          <div className="flex items-center space-x-6">
            <a className="hover:text-slate-300 transition-colors" href="#">
              Security
            </a>
            <a className="hover:text-slate-300 transition-colors" href="#">
              Status
            </a>
            <a className="hover:text-slate-300 transition-colors" href="#">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
