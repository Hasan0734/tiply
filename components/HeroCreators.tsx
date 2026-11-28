"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const creators = [
  {
    id: 1,
    name: "Sarah Chen",
    handle: "@sarahcreates",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWY9kMQhrFGa2cnM8s98r7o4CxD3jxUtW_RSyN1xe_tvpgGB-QH29Cqrq98w64VorocM4ya_0r863yaFQQUIBtO82UZaDzgOXPR5KpPqjUbyTwq7QfCzVt86CYLKDD8RmLhsIDGPKQ_AIgDRg2Wyg-R5g2zayE4Y2IfRuo8yu6i2K93XQ3OZHZcOfXSg6yq9t_82w_z9G6CtLU00aYdB2-o85S_LPgQWUUuMw7xFg",
    bio: "Digital artist & illustrator",
    stats: { tips: "$12.4K", supporters: 842 },
    rotation: 0,
    accent: "#3b82f6",
    gradient: "from-blue-500/20 to-purple-500/10",
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    handle: "@marcuscodes",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCyubEv3z498io6Smknj5pqN3ebwQVQoRqYOQKK1YzD0QAZWh9y4Ixj9PRZ-pjSQBz7MYaBnL93mwsYv0KEY_OqX_dyvmhoRq7yjdGtk7roLAK9Ooif6QsDCJ0tHAD8VBmTroWeL46Nj8R-iXA712hI7ifCNyCr_w4UOfo1DfHQLmb9fBTArTqhjeRyaXNjMJgQLF-EbheLQeLisZtzRud93okcz9o0Gvi1chWmYx0",
    bio: "Full-stack developer & educator",
    stats: { tips: "$8.2K", supporters: 567 },
    rotation: 4,
    accent: "#a855f7",
    gradient: "from-purple-500/20 to-pink-500/10",
    borderColor: "rgba(168, 85, 247, 0.3)",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    handle: "@emmawrites",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVoIQKDqViPIFkz_ZeFsx1r9XnMSqW7cNiv4U0tyVHi8ceiIcNr9RYiyCPtM00e9FS7MQX9_JikJ7j7F7P4ToQN6P8RYuYw2d-Nvg4PZ_d6B4WZn5yZKd8UytD3OXIcEcNYVcgDFIn_n-B0YLFgDsD5lQJXxKqDmMd0AL1ZdfF5tBbENJB7s9DlyTMV0UdLqIQduJqe1m9EQ2psYXd0eP-iA_OfT8AWC9u4J2aeig",
    bio: "Writer & newsletter creator",
    stats: { tips: "$15.7K", supporters: 1203 },
    rotation: 8,
    accent: "#ec4899",
    gradient: "from-pink-500/20 to-red-500/10",
    borderColor: "rgba(236, 72, 153, 0.3)",
  },
  {
    id: 4,
    name: "Alex Kim",
    handle: "@alexbeats",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEXnyjiJGcfXJsz-bSixYMzku68tzbqH6Rk1YfSscUaxRhh8TW_nJOgboWsyCruLgh7EiJAmtM9N7oXRizt57WSx5lYvL2rpTnN9Yo3dzeh_WhwdGkps-kvUGeQzzxqTqzUINTeCy-A8mRQI5QK7JYLCERz9PTQXJL5DhmzDRWkDF4Ej9b7xqnzcUMwoznJxT_DDv-2xDmseYSbgeWxvd7BRAzapuxeKXqioCgvv8",
    bio: "Music producer & beatmaker",
    stats: { tips: "$22.1K", supporters: 2156 },
    rotation: 12,
    accent: "#f97316",
    gradient: "from-orange-500/20 to-amber-500/10",
    borderColor: "rgba(249, 115, 22, 0.3)",
  },
];

const HeroCreators = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [animationTime, setAnimationTime] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % creators.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + creators.length) % creators.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isHovered) nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Animation loop for floating particles
  useEffect(() => {
    let frame: number;
    const animate = () => {
      setAnimationTime((prev) => prev + 16);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    setTouchStart(null);
  };

  const currentCreator = creators[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
      className="lg:col-span-5 relative flex justify-center perspective-container lg:py-6 h-full"
      data-purpose="hero-interactive-showcase"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Featured creators carousel"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl"
          style={{
            background: `radial-gradient(circle at center, ${currentCreator.accent} 0%, transparent 70%)`,
            transition: "all 1000ms ease-out",
          }}
        />
        {/* Floating particles */}
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-30 blur-xl"
            style={{
              width: `${40 + i * 20}px`,
              height: `${40 + i * 20}px`,
              top: `${20 + i * 15}%`,
              left: `${10 + i * 25}%`,
              background: currentCreator.accent,
              transform: `translate(${Math.sin(animationTime / 2000 + i) * 20}px, ${Math.cos(animationTime / 3000 + i) * 15}px)`,
              transition: "transform 1000ms ease-out",
            }}
          />
        ))}
      </div>

      <div className="relative w-full max-w-85 sm:max-w-95">
        {/* Floating stat cards */}
        {/* <div
          className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-6 pointer-events-none transition"
          data-purpose="floating-stats"
          style={{ transform: `translateY(${isHovered ? "-4px" : "0"})` }}
        >
          <div
            className="bg-[#17192a]/95 backdrop-blur-md border rounded-2xl px-4 py-3 flex items-center space-x-3.5 shadow-xl shadow-black/30 w-auto"
            style={{ borderColor: currentCreator.borderColor }}
            data-purpose="floating-stat-tips"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${currentCreator.accent}20` }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">
                {currentCreator.stats.tips}
              </p>
              <p className="text-[11px] text-slate-400 text-nowrap">
                Total Tips
              </p>
            </div>
          </div>

          <div
            className="bg-[#17192a]/95 backdrop-blur-md border rounded-2xl px-4 py-3 flex items-center space-x-3.5 shadow-xl shadow-black/30"
            style={{ borderColor: currentCreator.borderColor }}
            data-purpose="floating-stat-supporters"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${currentCreator.accent}20` }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">
                {currentCreator.stats.supporters}
              </p>
              <p className="text-[11px] text-slate-400">Supporters</p>
            </div>
          </div>
        </div> */}

        {/* Main creator card carousel */}
        <div
          className="relative perspective-1000"
          style={{ perspective: "1000px" }}
        >
          {creators.map((creator, index) => {
            const isActive = index === currentIndex;
            const isNext = index === (currentIndex + 1) % creators.length;
            const isPrev =
              index === (currentIndex - 1 + creators.length) % creators.length;

            let zIndex = 10;
            let opacity = 0;
            let scale = 0.85;
            let translateX = 0;
            let rotateY = 0;
            let filter = "blur(4px)";

            if (isActive) {
              zIndex = 20;
              opacity = 1;
              scale = 1;
              translateX = 0;
              rotateY = 0;
              filter = "none";
            } else if (isNext) {
              zIndex = 15;
              opacity = 0.6;
              scale = 0.92;
              translateX = 120;
              rotateY = -15;
              filter = "blur(1px)";
            } else if (isPrev) {
              zIndex = 15;
              opacity = 0.6;
              scale = 0.92;
              translateX = -120;
              rotateY = 15;
              filter = "blur(1px)";
            }

            return (
              <article
                key={creator.id}
                className="absolute inset-0 transition-all duration-700 ease-out cursor-grab active:cursor-grabbing"
                style={{
                  zIndex,
                  opacity,
                  transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  filter,
                  pointerEvents: isActive ? "auto" : "none",
                }}
                aria-hidden={!isActive}
                tabIndex={isActive ? 0 : -1}
                role="group"
                aria-roledescription="slide"
                aria-label={`${creator.name}, slide ${index + 1} of ${creators.length}`}
              >
                <div
                  className="creator-mockup-card relative rounded-3xl overflow-hidden border p-3"
                  style={{
                    background: `linear-gradient(to bottom, ${creator.gradient}, #0f0f1a)`,
                    borderColor: creator.borderColor,
                    boxShadow: isActive
                      ? `0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px ${creator.borderColor}, 0 0 60px -10px ${creator.accent}30`
                      : `0 10px 30px -10px rgba(0,0,0,0.3), 0 0 0 1px ${creator.borderColor}`,
                    transition: "all 500ms ease-out",
                  }}
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-slate-900 max-w-sm mx-auto">
                    <img
                      alt={`${creator.name} - ${creator.bio}`}
                      className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
                      src={creator.avatar}
                      loading={isActive ? "eager" : "lazy"}
                    />

                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, rgba(15,15,26,0.95) 0%, rgba(15,15,26,0.3) 40%, transparent 70%)`,
                      }}
                    />

                    {/* Accent glow at top */}
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `linear-gradient(to bottom, ${creator.accent}40, transparent)`,
                        borderRadius: "9999px",
                        filter: "blur(20px)",
                      }}
                    />

                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        aria-label={`Play ${creator.name}'s story`}
                        className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-md border flex items-center justify-center text-white pl-0.5 transition-all duration-300 hover:scale-110 hover:bg-black/80 shadow-2xl shadow-black/50"
                        style={{ borderColor: `${creator.accent}50` }}
                      >
                        <svg
                          className="w-6 h-6 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      </button>
                    </div>

                    {/* Creator info at bottom */}
                    <div className="absolute bottom-5 left-5 right-5 text-center">
                      <p className="text-white text-base sm:text-lg font-medium drop-shadow-lg tracking-wide mb-2">
                        {creator.name}
                      </p>
                      <p className="text-slate-300 text-sm font-normal tracking-wide mb-3">
                        {creator.handle} · {creator.bio}
                      </p>
                      <div className="flex text-center items-center gap-3 justify-center text-sm">
                        <div className="space-y-1">
                          <span className="font-semibold">
                            {creator.stats.tips}
                          </span>
                          <p className="text-slate-300"> Total Tips</p>
                        </div>
                        <div>
                          <span className="font-semibold">
                            {creator.stats.supporters}
                          </span>
                          <p className="text-slate-300">Supporters</p>
                        </div>
                      </div>
                      <svg
                        className="w-24 mx-auto text-slate-600 opacity-60 stroke-current"
                        fill="none"
                        strokeWidth="1.5"
                        viewBox="0 0 100 20"
                      >
                        <path d="M5 12 Q 25 2 50 12 T 95 12" />
                      </svg>
                      <p className="text-white text-sm font-medium drop-shadow-md mt-3 tracking-wide">
                        &ldquo;Thanks for your support! ❤️&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                {/* Rotation indicator */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span
                    className="text-[10px] font-mono text-slate-500"
                    style={{ color: creator.accent }}
                  >
                    {creator.rotation > 0 ? `+${creator.rotation}°` : "0°"}
                  </span>
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    style={{ color: creator.accent }}
                  >
                    <path
                      d="M4 14l5-9 4 11 7-14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dot indicators */}
        <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 flex items-center space-x-2.5 pointer-events-auto z-20">
          {creators.map((creator, index) => (
            <button
              key={creator.id}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? "w-8" : ""}`}
              style={{
                backgroundColor:
                  index === currentIndex
                    ? creator.accent
                    : "rgba(255,255,255,0.2)",
                boxShadow:
                  index === currentIndex
                    ? `0 0 12px ${creator.accent}`
                    : "none",
              }}
              aria-label={`Go to ${creator.name}`}
              aria-current={index === currentIndex ? "true" : "false"}
            />
          ))}
        </div>

        {/* Decorative wave */}
        <div className="absolute -bottom-16 right-4 w-48 h-32 pointer-events-none opacity-40">
          <svg
            className="w-full h-full stroke-current"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 120 70"
            style={{ color: currentCreator.accent }}
          >
            <path
              d="M10 50 C 40 80, 80 50, 60 20 C 45 -5, 110 5, 110 55"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default HeroCreators;
