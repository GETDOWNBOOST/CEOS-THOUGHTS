import Header from "@/components/header";
import Footer from "@/components/footer";
import EnhancedAffordabilityCalculator from "@/components/enhanced-affordability-calculator";

export default function Affordability() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <EnhancedAffordabilityCalculator />
      <Footer />
    </div>
  );
}