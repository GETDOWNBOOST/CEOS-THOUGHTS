import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  TrendingUp, 
  Brain, 
  Award, 
  Users, 
  Zap, 
  Building,
  Target,
  Lightbulb
} from "lucide-react";
import joshuaImage from "@assets/Untitled design (1)_1759140050454.jpg";

export default function AboutUs() {
  const leadership = [
    {
      name: "Joshua Daniel",
      title: "Chief Executive Officer & REALTOR",
      image: joshuaImage,
      experience: "12+ years",
      background: "Former Amazon Senior Director",
      description: "Visionary leader who spent over a decade at Amazon building scalable AI-powered platforms. Joshua brings deep expertise in machine learning, customer experience optimization, and market disruption to revolutionize the real estate industry.",
      specialties: ["AI & Machine Learning", "Platform Architecture", "Customer Experience", "Market Strategy"]
    },
    {
      name: "Syl W",
      title: "Co-Founder & Chief Technology Officer",
      image: null, // Will render S logo instead
      experience: "11+ years", 
      background: "Former Amazon Principal Engineer",
      description: "Technology innovator with extensive experience building AI systems at Amazon scale. Syl architected recommendation engines serving millions of users and now applies this expertise to transform property discovery and matching.",
      specialties: ["Software Architecture", "AI Algorithms", "Data Engineering", "Product Strategy"]
    }
  ];

  const milestones = [
    {
      year: "2023",
      title: "Down Founded",
      description: "Joshua and Syl left Amazon to revolutionize real estate with AI"
    },
    {
      year: "2024", 
      title: "AI Platform Launch",
      description: "Deployed advanced property matching algorithms"
    },
    {
      year: "2024",
      title: "$10M+ Saved",
      description: "Helped Canadian families save over $10M in down payments"
    },
    {
      year: "2025",
      title: "National Expansion",
      description: "Expanding AI-powered services across Canada"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Homeowners" },
    { number: "95%", label: "Client Satisfaction" },
    { number: "$10M+", label: "Down Payment Assistance" },
    { number: "24/7", label: "AI Support" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-primary">Down</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
              Former Amazon executives leveraging artificial intelligence to make homeownership accessible for every Canadian family.
            </p>
            <div className="flex justify-center space-x-4 mb-8">
              <Badge variant="secondary" className="px-4 py-2">
                <Brain className="w-4 h-4 mr-2" />
                AI-Powered
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                <Award className="w-4 h-4 mr-2" />
                Amazon Alumni
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                10,000+ Families Helped
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                At Down, we believe that homeownership shouldn't be a privilege reserved for the wealthy. 
                Our mission is to democratize real estate through cutting-edge AI technology, making it 
                possible for every Canadian family to achieve their dream of homeownership.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                By leveraging our Amazon-scale experience in artificial intelligence and customer-centric 
                design, we're building the future of real estate - one that's transparent, efficient, and 
                genuinely focused on helping buyers succeed.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">$25K</div>
                  <div className="text-gray-600">Max Down Payment Boost</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">24hr</div>
                  <div className="text-gray-600">Pre-Approval Process</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <TrendingUp className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Data-Driven</h3>
                <p className="text-sm text-gray-600">Advanced analytics power every decision</p>
              </Card>
              <Card className="p-6 text-center">
                <Brain className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">AI-First</h3>
                <p className="text-sm text-gray-600">Machine learning optimizes your search</p>
              </Card>
              <Card className="p-6 text-center">
                <Users className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Customer-Centric</h3>
                <p className="text-sm text-gray-600">Your success is our only metric</p>
              </Card>
              <Card className="p-6 text-center">
                <Zap className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-gray-600">Constantly evolving technology</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600">Amazon veterans bringing world-class AI expertise to real estate</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {leadership.map((leader, index) => (
              <Card key={index} className="overflow-hidden shadow-lg">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    {leader.image ? (
                      <img 
                        src={leader.image} 
                        alt={leader.name}
                        className="w-full h-64 md:h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-64 md:h-full bg-primary flex items-center justify-center">
                        <span className="text-6xl font-bold text-white">S</span>
                      </div>
                    )}
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-center mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{leader.name}</h3>
                        <p className="text-primary font-semibold">{leader.title}</p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <Badge variant="outline" className="mr-2 mb-2">
                        {leader.experience}
                      </Badge>
                      <Badge variant="outline" className="mb-2">
                        {leader.background}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-4 text-sm">{leader.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {leader.specialties.map((specialty, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Impact by Numbers</h2>
            <p className="text-xl opacity-90">Measurable results for Canadian families</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">From Amazon to revolutionizing Canadian real estate</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gray-300"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="p-6">
                      <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </Card>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Focus */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Amazon-Scale Technology</h2>
            <p className="text-xl text-gray-600">Bringing enterprise AI capabilities to Canadian real estate</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center shadow-lg">
              <Brain className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">AI Property Matching</h3>
              <p className="text-gray-600 mb-4">
                Our recommendation engine analyzes thousands of data points to find your perfect home, 
                just like Amazon's product recommendations but for real estate.
              </p>
              <Badge variant="outline">Machine Learning</Badge>
            </Card>

            <Card className="p-8 text-center shadow-lg">
              <Target className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Predictive Analytics</h3>
              <p className="text-gray-600 mb-4">
                Advanced algorithms predict market trends and property values, giving you insights 
                that were previously only available to institutional investors.
              </p>
              <Badge variant="outline">Data Science</Badge>
            </Card>

            <Card className="p-8 text-center shadow-lg">
              <Lightbulb className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">Intelligent Automation</h3>
              <p className="text-gray-600 mb-4">
                Automated workflows handle complex paperwork and coordination, freeing up time 
                for what matters most - finding your dream home.
              </p>
              <Badge variant="outline">Process Automation</Badge>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience the Future?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of Canadians who have already discovered how AI can revolutionize their home buying journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pre-qualification">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Get Pre-Qualified
              </Button>
            </Link>
            <Link href="/ai-recommendations">
              <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">
                Try AI Matching
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}