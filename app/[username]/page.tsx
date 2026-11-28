import CreatorBanner from "@/components/CreatorBanner";
import CreatorStates from "@/components/CreatorStates";
import Support from "@/components/Support";

export default function Creator() {
  return (
    <main className="relative z-10 max-w-7xl mx-auto px-6 pt-6 pb-20 space-y-6">
     
      <CreatorBanner />
      <CreatorStates />
      <Support />
    </main>
  );
}
