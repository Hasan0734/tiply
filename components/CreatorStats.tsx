"use client";

import { LucideIcon, User, Calendar, DollarSign } from "lucide-react";
import { motion } from "framer-motion";


type CreatorStat = {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  description: string;
};

const stateData: CreatorStat[] = [
  {
    label: "Total Tips",
    value: "$12,450",
    icon: DollarSign,
    iconBg: "bg-emerald-500/15 text-emerald-400",
    iconColor: "emerald-400",
    description: "Amount earned from tips",
  },
  {
    label: "Supporters",
    value: 842,
    icon: User,
    iconBg: "bg-brand-500/15 text-brand-400",
    iconColor: "#a78bfa",
    description: "Total number of supporters",
  },
  {
    label: "Monthly Supporters",
    value: 12,
    icon: Calendar,
    iconBg: "bg-[#6366f1]/15 text-[#818cf8]",
    iconColor: "#818cf8",
    description: "Supporters this month",
  },
];

const StatCard = ({ item, index }: { item: CreatorStat; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
    className="flex items-center space-x-4 pt-2 md:pt-0"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.1 + 0.1, duration: 0.4, ease: "easeOut" }}
      className={`w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0`}
    >
      <item.icon className="h-6 w-6" />
    </motion.div>
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 + 0.2, duration: 0.4, ease: "easeOut" }}
    >
      <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
        {item.value}
      </div>
      <div className="text-xs text-slate-400 font-medium">
        {item.description}
      </div>
    </motion.div>
  </motion.div>
);

const CreatorStats = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="w-full rounded-2xl bg-[#141523] border border-brand-cardBorder p-5 sm:p-6 shadow-lg"
    >
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-brand-cardBorder"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
        }}
      >
        {stateData.map((item, index) => (
          <StatCard key={index} item={item} index={index} />
        ))}
      </motion.div>
    </motion.div>
  );
};

export default CreatorStats;
