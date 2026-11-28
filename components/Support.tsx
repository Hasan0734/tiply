"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const SupportTypeCard = ({
  type,
  isActive,
  onClick,
}: {
  type: (typeof SUPPORT_TYPES)[0];
  isActive: boolean;
  onClick: () => void;
}) => (
  <motion.label
    key={type.id}
    variants={itemVariants}
    className={`support-radio-card block p-3.5 rounded-xl border cursor-pointer transition-all ${
      isActive
        ? "border-blue-600 bg-[#1a1b2e]/60"
        : "border-brand-cardBorder bg-[#171827]/40 hover:border-slate-600"
    }`}
    data-type={type.id}
    onClick={onClick}
  >
    <div className="flex items-start space-x-3">
      <motion.div
        className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
          isActive ? "border-blue-600" : "border-slate-600"
        }`}
        animate={{ scale: isActive ? 1 : 0.9 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className={`radio-dot w-2 h-2 rounded-full ${
            isActive ? "bg-blue-600" : "bg-transparent"
          }`}
          animate={{ scale: isActive ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        ></motion.div>
      </motion.div>
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-semibold text-white">{type.title}</span>
          {type.badge && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-700 text-white"
            >
              {type.badge}
            </motion.span>
          )}
        </div>
        <div className="text-xs text-slate-400 mt-0.5">{type.description}</div>
      </div>
    </div>
    <input
      type="radio"
      name="support-type"
      value={type.id}
      checked={isActive}
      onChange={() => onClick()}
      className="sr-only"
    />
  </motion.label>
);

const AmountButton = ({
  amount,
  isActive,
  onClick,
}: {
  amount: number | "custom";
  isActive: boolean;
  onClick: () => void;
}) => (
  <motion.button
    key={amount}
    variants={itemVariants}
    className={`amount-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
      isActive
        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-purple-900/30"
        : "bg-[#1a1b2b] text-slate-300 hover:text-white border-brand-cardBorder"
    }`}
    data-amount={amount}
    type="button"
    onClick={onClick}
    whileTap={{ scale: 0.95 }}
    whileHover={{ scale: 1.02 }}
  >
    {amount === "custom" ? "$ Custom" : `$${amount}`}
  </motion.button>
);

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
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      id="support-section"
    >
      <motion.form
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        className="lg:col-span-8 rounded-2xl bg-[#141523] border border-brand-cardBorder p-6 sm:p-7 shadow-lg flex flex-col justify-between"
        onSubmit={handleSubmit}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <h2 className="text-lg font-bold text-white tracking-tight mb-5">
            Choose Your Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="md:col-span-5 space-y-3"
            >
              {SUPPORT_TYPES.map((type, index) => (
                <SupportTypeCard
                  key={type.id}
                  type={type}
                  isActive={supportType === type.id}
                  onClick={() => setSupportType(type.id)}
                  />
              ))}
            </motion.div>

            <div className="md:col-span-7 space-y-4">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap items-center gap-2"
              >
                {PRESET_AMOUNTS.map((amount, index) => (
                  <AmountButton
                    key={amount}
                    amount={amount}
                    isActive={selectedAmount === amount}
                    onClick={() => setSelectedAmount(amount)}
                  />
                ))}
                <AmountButton
                  amount="custom"
                  isActive={selectedAmount === "custom"}
                  onClick={() => setSelectedAmount("custom")}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {selectedAmount === "custom" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
                    id="custom-amount-box"
                  >
                    <input
                      className="w-full bg-[#12131f] border border-[#2e314d] focus:border-brand-600 focus:ring-1 focus:ring-brand-600 text-xs text-white placeholder-slate-500 rounded-xl px-3.5 py-2.5 transition-all outline-none"
                      id="custom-input-field"
                      min="1"
                      placeholder="Enter custom amount ($)"
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                    />
                  </motion.div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                className="space-y-1.5"
              >
                <label
                  className="block text-xs font-medium text-slate-400"
                  htmlFor="support-message"
                >
                  Add a message (optional)
                </label>
                <textarea
                  className="w-full bg-[#12131f] border border-brand-cardBorder focus:border-blue-600 focus:ring-1 focus:ring-blue-600 text-xs text-slate-200 placeholder-slate-500 rounded-xl p-3.5 resize-none h-24 outline-none transition-all"
                  id="support-message"
                  placeholder="Your kind words..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="mt-6 pt-2"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-lg shadow-purple-900/30 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            id="checkout-action-btn"
            type="submit"
          >
            <span>Continue to Checkout</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </motion.form>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="lg:col-span-4"
      >
        <AppreciationCard />
      </motion.div>
    </motion.div>
  );
};

export default Support;