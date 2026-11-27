import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  ArrowRight,
  Heart,
  Users,
  Zap,
  CheckCircle2,
  Star,
  TrendingUp,
  Share2,
  Send,
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  Shield,
  BarChart3,
  Gift,
  CreditCard,
  Globe,
  ChevronDown,
  Menu,
  X,
  Quote,
} from "lucide-react";
import Hero from "@/components/Hero";
import PopularCreators from "@/components/PopularCreators";
import HowItWorks from "@/components/HowItWorks";
import FeaturesSection from "@/components/FeaturesSection";
import FinalCTASection from "@/components/FinalCTASection";

const featuredCreators = [
  {
    name: "Sarah Chen",
    username: "@sarahcreates",
    category: "Digital Art",
    tips: 12840,
    supporters: 342,
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Marcus Lee",
    username: "@marcusmusic",
    category: "Music",
    tips: 8520,
    supporters: 218,
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    name: "Aisha Patel",
    username: "@aishawrites",
    category: "Writing",
    tips: 6340,
    supporters: 156,
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "Tom Rivera",
    username: "@tomtech",
    category: "Tech",
    tips: 15200,
    supporters: 489,
    avatar: "https://i.pravatar.cc/150?img=8",
  },
];

const features = [
  {
    icon: Zap,
    title: "One-time tips",
    description:
      "Show appreciation instantly with a single, meaningful contribution. No subscription required.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Heart,
    title: "Monthly support",
    description:
      "Keep creators going with recurring monthly support that fits your budget.",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    icon: Users,
    title: "Simple creator pages",
    description:
      "Clean, shareable profile pages that feel personal and professional.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: TrendingUp,
    title: "Transparent history",
    description:
      "Track every tip, supporter, and milestone in one beautiful dashboard.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

const stats = [
  { value: "2.4M+", label: "Tips sent" },
  { value: "50K+", label: "Creators" },
  { value: "$12M", label: "Paid out" },
  { value: "4.9/5", label: "Rating" },
];

const testimonials = [
  {
    quote:
      "Tiply changed how I connect with my audience. The monthly support is a game-changer.",
    name: "Sarah Chen",
    role: "Digital Artist",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    quote:
      "Finally, a tipping platform that feels premium. My supporters love the experience.",
    name: "Marcus Lee",
    role: "Music Producer",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
  {
    quote:
      "Setup took 2 minutes. I've never had an easier time getting support for my work.",
    name: "Aisha Patel",
    role: "Writer",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
];

export default function Home() {
  return (
    <main className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-20 space-y-24 sm:space-y-32">
      <Hero />
      <PopularCreators />
      <HowItWorks />
      <FeaturesSection />
      <FinalCTASection />
    </main>
  );
}
