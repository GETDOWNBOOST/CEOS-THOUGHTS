import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-2xl font-bold text-primary cursor-pointer">Down</h1>
              </Link>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <Link href="/about" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  About
                </Link>
                <Link href="/search" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Find
                </Link>
                <Link href="/ai-recommendations" className="text-primary hover:text-blue-700 px-3 py-2 text-sm font-bold transition-colors">
                  AI Match
                </Link>
                <Link href="/affordability" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Calculator
                </Link>
                <Link href="/pre-qualification" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Buy
                </Link>
                <Link href="/valuation" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Sell
                </Link>
                <Link href="/agents" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Agents
                </Link>
                <Link href="/fire-sale" className="text-red-600 hover:text-red-700 px-3 py-2 text-sm font-bold transition-colors">
                  🔥 Fire Sale
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+18444389696" className="text-primary hover:text-blue-700 font-medium transition-colors">
              1-(844) GET-DOWN
            </a>
            <Link href="/pre-qualification">
              <Button>Get Started</Button>
            </Link>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-primary transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/about" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/search" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Find
            </Link>
            <Link href="/ai-recommendations" className="block px-3 py-2 text-base font-bold text-primary hover:text-blue-700 transition-colors">
              AI Match
            </Link>
            <Link href="/affordability" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Calculator
            </Link>
            <Link href="/pre-qualification" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Buy
            </Link>
            <Link href="/valuation" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Sell
            </Link>
            <Link href="/agents" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Agents
            </Link>
            <Link href="/fire-sale" className="block px-3 py-2 text-base font-bold text-red-600 hover:text-red-700 transition-colors">
              🔥 Fire Sale
            </Link>
            <div className="border-t pt-4 pb-3">
              <a href="tel:+18444389696" className="block px-3 py-2 text-base font-medium text-primary">
                1-(844) GET-DOWN
              </a>
              <div className="px-3 mt-2">
                <Link href="/pre-qualification">
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
