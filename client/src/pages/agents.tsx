import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import AgentCard from "@/components/agent-card";
import type { Agent } from "@shared/schema";

export default function Agents() {
  const { data: agents, isLoading } = useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Your Dedicated Agents
            </h1>
            <p className="text-xl text-gray-600">
              Professional, salaried agents focused on your success
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white animate-pulse rounded-xl h-64"></div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              {agents?.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
