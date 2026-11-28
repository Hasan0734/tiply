"use client";

import { useState } from "react";
import AppreciationCard from "./AppreciationCard";

const SUPPORT_TYPES: {
  id: "one-time" | "monthly";
  title: string;
  description: string;
  badge?: string;
}[] = [
  {
    id: "one-time",
    title: "One-Time Tip",
    description: "Show some love ❤️",
  },
  {
    id: "monthly",
    title: "Monthly Support",
    description: "Support me every month",
    badge: "Most Popular",
  },
];

const PRESET_AMOUNTS = [5, 10, 25, 50] as const;

type SupportType = (typeof SUPPORT_TYPES)[number]["id"];

const Support = () => {
  const [supportType, setSupportType] = useState<SupportType>("one-time");
  const [selectedAmount, setSelectedAmount] = useState<number | "custom">(10);
  const [customAmount, setCustomAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const amount =
      selectedAmount === "custom" ? Number(customAmount) : selectedAmount;

    const formData = {
      supportType,
      amount,
      customAmount: selectedAmount === "custom" ? customAmount : undefined,
      message,
    };

    // Submit to API endpoint
    fetch("/api/support", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network error");
        return res.json();
      })
      .then((data) => {
        console.log("API response:", data);
        // Reset form or show success
        setMessage("");
        setCustomAmount("");
        setSelectedAmount(10);
      })
      .catch((err) => {
        console.error("Submission error:", err);
      });
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      id="support-section"
    >
      <form
        className="lg:col-span-8 rounded-2xl bg-[#141523] border border-brand-cardBorder p-6 sm:p-7 shadow-lg flex flex-col justify-between"
        onSubmit={handleSubmit}
      >
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight mb-5">
            Choose Your Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 space-y-3">
              {SUPPORT_TYPES.map((type) => {
                const isActive = supportType === type.id;
                return (
                  <label
                    key={type.id}
                    className={`support-radio-card block p-3.5 rounded-xl border cursor-pointer transition-all ${
                      isActive
                        ? "border-brand-600 bg-[#1a1b2e]/60"
                        : "border-brand-cardBorder bg-[#171827]/40 hover:border-slate-600"
                    }`}
                    data-type={type.id}
                  >
                    <div className="flex items-start space-x-3">
                      <div
                        className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          isActive ? "border-brand-600" : "border-slate-600"
                        }`}
                      >
                        <div
                          className={`radio-dot w-2 h-2 rounded-full ${
                            isActive ? "bg-brand-600" : "bg-transparent"
                          }`}
                        ></div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-semibold text-white">
                            {type.title}
                          </span>
                          {type.badge && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-brand-700 text-white">
                              {type.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">
                          {type.description}
                        </div>
                      </div>
                    </div>
                    <input
                      type="radio"
                      name="support-type"
                      value={type.id}
                      checked={isActive}
                      onChange={() => setSupportType(type.id)}
                      className="sr-only"
                    />
                  </label>
                );
              })}
            </div>

            <div className="md:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {PRESET_AMOUNTS.map((amount) => {
                  const isActive = selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      className={`amount-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        isActive
                          ? "bg-brand-600 text-white border-brand-600 shadow-md shadow-purple-900/30"
                          : "bg-[#1a1b2b] text-slate-300 hover:text-white border-brand-cardBorder"
                      }`}
                      data-amount={amount}
                      type="button"
                      onClick={() => setSelectedAmount(amount)}
                    >
                      ${amount}
                    </button>
                  );
                })}
                <button
                  className={`amount-btn px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    selectedAmount === "custom"
                      ? "bg-brand-600 text-white border-brand-600 shadow-md shadow-purple-900/30"
                      : "bg-[#1a1b2b] text-slate-300 hover:text-white border-brand-cardBorder"
                  }`}
                  data-amount="custom"
                  type="button"
                  onClick={() => setSelectedAmount("custom")}
                >
                  $ Custom
                </button>
              </div>
              {selectedAmount === "custom" && (
                <div id="custom-amount-box">
                  <input
                    className="w-full bg-[#12131f] border border-[#2e314d] focus:border-brand-600 focus:ring-1 focus:ring-brand-600 text-xs text-white placeholder-slate-500 rounded-xl px-3.5 py-2.5 transition-all outline-none"
                    id="custom-input-field"
                    min="1"
                    placeholder="Enter custom amount ($)"
                    type="number"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                  />
                </div>
              )}
              <div className="space-y-1.5">
                <label
                  className="block text-xs font-medium text-slate-400"
                  htmlFor="support-message"
                >
                  Add a message (optional)
                </label>
                <textarea
                  className="w-full bg-[#12131f] border border-brand-cardBorder focus:border-brand-600 focus:ring-1 focus:ring-brand-600 text-xs text-slate-200 placeholder-slate-500 rounded-xl p-3.5 resize-none h-24 outline-none transition-all"
                  id="support-message"
                  placeholder="Your kind words..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 pt-2">
          <button
            className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-lg shadow-purple-900/30 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            id="checkout-action-btn"
            type="submit"
          >
            <span>Continue to Checkout</span>
            <span>→</span>
          </button>
        </div>
      </form>

      <AppreciationCard />
    </div>
  );
};

export default Support;