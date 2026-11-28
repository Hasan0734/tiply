const AppreciationCard = () => {
  return (
    <div className="lg:col-span-4 rounded-2xl bg-[#141523] border border-brand-cardBorder p-7 shadow-lg flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-purple-600/10 blur-3xl rounded-full pointer-events-none"></div>
      <div className="relative w-36 h-36 flex items-center justify-center my-3">
        <svg
          className="w-32 h-32"
          fill="none"
          viewBox="0 0 140 140"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="cupGrad"
              x1="30"
              x2="95"
              y1="55"
              y2="120"
            >
              <stop offset="0%" stopColor="#b49aff"></stop>
              <stop offset="100%" stopColor="#7c3aed"></stop>
            </linearGradient>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="heartSteamGrad"
              x1="50"
              x2="80"
              y1="20"
              y2="50"
            >
              <stop offset="0%" stopColor="#ffd5e5"></stop>
              <stop offset="100%" stopColor="#f472b6"></stop>
            </linearGradient>
          </defs>
          <path
            d="M22 62L24 57L29 55L24 53L22 48L20 53L15 55L20 57L22 62Z"
            fill="#d8b4fe"
            opacity="0.8"
          ></path>
          <path
            d="M112 45L113.5 41L118 39.5L113.5 38L112 34L110.5 38L106 39.5L110.5 41L112 45Z"
            fill="#c084fc"
            opacity="0.9"
          ></path>
          <circle cx="118" cy="68" fill="#d8b4fe" opacity="0.7" r="2"></circle>
          <path
            d="M92 68H104C111.732 68 118 74.268 118 82C118 89.732 111.732 96 104 96H92"
            stroke="#8b5cf6"
            stroke-linecap="round"
            stroke-width="7"
          ></path>
          <rect
            fill="url(#cupGrad)"
            height="54"
            rx="16"
            width="68"
            x="28"
            y="58"
          ></rect>
          <ellipse
            cx="62"
            cy="58"
            fill="#ddd6fe"
            opacity="0.4"
            rx="34"
            ry="7"
          ></ellipse>
          <path
            d="M62 90C62 90 53 84.5 53 78.5C53 75.5 55.4 73 58.4 73C60.2 73 61.8 74 62 75.5C62.2 74 63.8 73 65.6 73C68.6 73 71 75.5 71 78.5C71 84.5 62 90 62 90Z"
            fill="#ffffff"
            opacity="0.95"
          ></path>
          <path
            d="M62 44C62 44 48 33.5 48 22C48 16.5 52.5 12 58 12C61.3 12 64.2 13.8 65.5 16.5C66.8 13.8 69.7 12 73 12C78.5 12 83 16.5 83 22C83 33.5 62 44 62 44Z"
            fill="url(#heartSteamGrad)"
          ></path>
          <path
            d="M43 38C41 33 44 28 47 26"
            opacity="0.6"
            stroke="#c084fc"
            stroke-linecap="round"
            stroke-width="2.5"
          ></path>
          <path
            d="M83 38C85 33 82 28 79 26"
            opacity="0.6"
            stroke="#c084fc"
            stroke-linecap="round"
            stroke-width="2.5"
          ></path>
        </svg>
      </div>
      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mt-2 max-w-50">
        Every tip means a lot to me! 💜
      </h3>
      <div className="mt-4 flex items-center justify-center text-brand-500">
        <svg className="w-24 h-5" fill="none" viewBox="0 0 100 20">
          <path
            d="M4 14C18 3 32 17 48 8C64 -1 78 15 96 6"
            stroke="#8b5cf6"
            stroke-linecap="round"
            stroke-width="3"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default AppreciationCard;