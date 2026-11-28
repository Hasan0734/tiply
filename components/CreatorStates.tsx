import { LucideIcon, User, Calendar, DollarSign } from "lucide-react";


type CreatorState = {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  description: string;
};

const stateData: CreatorState[] = [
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

const CreatorStates = () => {
  return (
    <div className="w-full rounded-2xl bg-[#141523] border border-brand-cardBorder p-5 sm:p-6 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-brand-cardBorder">
        {stateData.map((item, index) => (
          <div
            key={index}
            className="flex items-center space-x-4 pt-2 md:pt-0"
          >
            <div
              className={`
                w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0
              `}
            >
              <item.icon className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {item.value}
              </div>
              <div className="text-xs text-slate-400 font-medium">
                {item.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreatorStates;
