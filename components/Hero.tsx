import React from "react";

const Hero = () => {
  return (
    <section
      className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center pt-2 pb-6"
      data-purpose="hero-content"
    >
      <div className="lg:col-span-6 space-y-7">
        <div
          className="inline-flex items-center space-x-2 bg-[#1d1b32] border border-[#2f2b4e] rounded-full px-4 py-1.5 shadow-sm"
          data-purpose="support-badge"
        >
          <span className="text-sm">💖</span>
          <span className="text-xs font-medium text-slate-200 tracking-wide">
            Support the creators you love
          </span>
        </div>
        <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
          A little support <br />
          means a <span className="text-brand-500">lot.</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
          A simple, seamless way to show your support with one-time tips and
          monthly memberships. Fuel the creativity of the artists, builders, and
          storytellers you adore.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            className="inline-flex items-center space-x-2 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-purple-900/40 hover:shadow-purple-700/50 transition-all duration-200 transform hover:-translate-y-0.5"
            href="#creators"
          >
            <span>Explore Creators</span>
            <svg
              className="w-4 h-4 ml-0.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              viewBox="0 0 24 24"
            >
              <path
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </a>
          <a
            className="inline-flex items-center bg-[#151627] hover:bg-[#1f2038] text-slate-200 hover:text-white border border-[#272a44] hover:border-brand-500/40 text-sm font-semibold px-7 py-3.5 rounded-full transition-all duration-200"
            href="#"
          >
            Start Your Page
          </a>
        </div>
        <div
          className="pt-4 flex items-center space-x-3.5"
          data-purpose="social-proof"
        >
          <div className="flex -space-x-2.5 overflow-hidden">
            <img
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyubEv3z498io6Smknj5pqN3ebwQVQoRqYOQKK1YzD0QAZWh9y4Ixj9PRZ-pjSQBz7MYaBnL93mwsYv0KEY_OqX_dyvmhoRq7yjdGtk7roLAK9Ooif6QsDCJ0tHAD8VBmTroWeL46Nj8R-iXA712hI7ifCNyCr_w4UOfo1DfHQLmb9fBTArTqhjeRyaXNjMJgQLF-EbheLQeLisZtzRud93okcz9o0Gvi1chWmYx0"
            />
            <img
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVoIQKDqViPIFkz_ZeFsx1r9XnMSqW7cNiv4U0tyVHi8ceiIcNr9RYiyCPtM00e9FS7MQX9_JikJ7j7F7P4ToQN6P8RYuYw2d-Nvg4PZ_d6B4WZn5yZKd8UytD3OXIcEcNYVcgDFIn_n-B0YLFgDsD5lQJXxKqDmMd0AL1ZdfF5tBbENJB7s9DlyTMV0UdLqIQduJqe1m9EQ2psYXd0eP-iA_OfT8AWC9u4J2aeig"
            />
            <img
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEXnyjiJGcfXJsz-bSixYMzku68tzbqH6Rk1YfSscUaxRhh8TW_nJOgboWsyCruLgh7EiJAmtM9N7oXRizt57WSx5lYvL2rpTnN9Yo3dzeh_WhwdGkps-kvUGeQzzxqTqzUINTeCy-A8mRQI5QK7JYLCERz9PTQXJL5DhmzDRWkDF4Ej9b7xqnzcUMwoznJxT_DDv-2xDmseYSbgeWxvd7BRAzapuxeKXqioCgvv8"
            />
            <img
              alt="Supporter avatar"
              className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-dark object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqfINQWeIIG7bcSb8G8xkrJJA6K2ucMw0hSJdC6SVPLVPFSfqBeknJIrAIW2jNxU1VPdbn5ky197YnWKAi7KYl9S5Dh3LXr3GQuPMFDbGbu2BBRs6CilbzyPB29CkPJWFB-g7g-ult0haX8U4h5aw8JRa2rBoxiXgoO6Bojt7PwAUPloTmdR3MNTjKJTL3rtyFNPcl3M0AWLcJSuQ25DUOyA8sjGFE_ff8KJaB02E"
            />
          </div>
          <span className="text-xs font-normal text-slate-400">
            Trusted by
            <strong className="font-semibold text-slate-200">
              10K+ supporters
            </strong>
          </span>
        </div>
      </div>
      <div
        className="lg:col-span-6 relative flex justify-center perspective-container lg:py-6"
        data-purpose="hero-interactive-showcase"
      >
        <div className="absolute -top-6 right-16 text-purple-400 select-none pointer-events-none opacity-80">
          <svg
            className="w-10 h-10 transform rotate-12 stroke-current"
            fill="none"
            stroke-width="2.5"
            viewBox="0 0 24 24"
          >
            <path
              d="M4 14l5-9 4 11 7-14"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>
          </svg>
        </div>
        <div className="relative w-full max-w-85 sm:max-w-95">
          <div
            className="floating-card-1 absolute -top-5 -left-8 sm:-left-12 z-20 bg-[#17192a]/95 backdrop-blur-md border border-[#2b2e4c] rounded-2xl px-4 py-3 flex items-center space-x-3.5"
            data-purpose="floating-stat-tips"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-900/60 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <svg
                className="w-4 h-4 fill-current text-purple-300"
                viewBox="0 0 24 24"
              >
                <path d="M2 19h18a1 1 0 0 0 1-1v-2H1v2a1 1 0 0 0 1 1zm18-14H4v8a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4v-1h1a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm1 4a1 1 0 0 1-1 1h-1V7h1a1 1 0 0 1 1 1z"></path>
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">
                $12,450
              </p>
              <p className="text-[11px] text-slate-400">Total Tips</p>
            </div>
          </div>
          <div
            className="creator-mockup-card relative rounded-3xl bg-linear-to-b from-brand-200 to-brand-dark border border-[#2c304d] p-3 overflow-hidden"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-4/5 bg-slate-900">
              <img
                alt="Featured Creator"
                className="w-full h-full object-cover object-top"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWY9kMQhrFGa2cnM8s98r7o4CxD3jxUtW_RSyN1xe_tvpgGB-QH29Cqrq98w64VorocM4ya_0r863yaFQQUIBtO82UZaDzgOXPR5KpPqjUbyTwq7QfCzVt86CYLKDD8RmLhsIDGPKQ_AIgDRg2Wyg-R5g2zayE4Y2IfRuo8yu6i2K93XQ3OZHZcOfXSg6yq9t_82w_z9G6CtLU00aYdB2-o85S_LPgQWUUuMw7xFg"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="Play creator story"
                  className="w-12 h-12 rounded-full bg-black/55 backdrop-blur-md border border-white/25 flex items-center justify-center text-white pl-0.5 hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p
                  className="text-white text-base sm:text-lg font-medium drop-shadow-md tracking-wide"
                  // style='font-family: "Caveat", cursive'
                >
                  Thanks for your support! ❤️
                </p>
                <svg
                  className="w-20 mx-auto mt-0.5 text-brand-400 opacity-90 stroke-current"
                  fill="none"
                  stroke-width="2"
                  viewBox="0 0 100 20"
                >
                  <path d="M5 12 Q 25 2 50 12 T 95 12"></path>
                </svg>
              </div>
            </div>
          </div>
          <div
            className="floating-card-2 absolute -bottom-5 -left-6 sm:-left-10 z-20 bg-[#17192a]/95 backdrop-blur-md border border-[#2b2e4c] rounded-2xl px-4 py-3 flex items-center space-x-3.5"
            data-purpose="floating-stat-supporters"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-900/60 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <svg
                className="w-4 h-4 fill-current text-purple-300"
                viewBox="0 0 24 24"
              >
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"></path>
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">842</p>
              <p className="text-[11px] text-slate-400">Supporters</p>
            </div>
          </div>
          <div className="absolute -bottom-10 right-4 text-brand-500 opacity-60 pointer-events-none">
            <svg
              className="w-24 h-16 stroke-current"
              fill="none"
              stroke-width="2.5"
              viewBox="0 0 120 70"
            >
              <path
                d="M10 50 C 40 80, 80 50, 60 20 C 45 -5, 110 5, 110 55"
                stroke-linecap="round"
              ></path>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
