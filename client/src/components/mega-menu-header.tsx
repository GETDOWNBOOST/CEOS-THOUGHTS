import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

export default function MegaMenuHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [findDropdownOpen, setFindDropdownOpen] = useState(false);
  const [buyDropdownOpen, setBuyDropdownOpen] = useState(false);
  const [sellDropdownOpen, setSellDropdownOpen] = useState(false);
  const [upsizeDropdownOpen, setUpsizeDropdownOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="text-2xl font-bold text-primary cursor-pointer" data-testid="logo-home">Down</h1>
              </Link>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                {/* Find Dropdown */}
                <div 
                  className="relative group"
                  onMouseEnter={() => setFindDropdownOpen(true)}
                  onMouseLeave={() => setFindDropdownOpen(false)}
                >
                  <button className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors flex items-center">
                    Find <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  {findDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg border z-50">
                      <div className="py-2">
                        <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Find a Home</h3>
                        <Link href="/browse-homes" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Browse Homes</Link>
                        <Link href="/calculator/home-affordability" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">How much can I afford?</Link>
                        <Link href="/buyer/mortgage-rates" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Current Mortgage Rates</Link>
                        <Link href="/buyer/mortgage-pre-qualification" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mortgage Pre-Qualification</Link>
                        <Link href="/calculator/mortgage-payment" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Mortgage Calculator</Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Buy Dropdown */}
                <div 
                  className="relative group"
                  onMouseEnter={() => setBuyDropdownOpen(true)}
                  onMouseLeave={() => setBuyDropdownOpen(false)}
                >
                  <button className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors flex items-center">
                    Buy <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  {buyDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg border z-50">
                      <div className="py-2">
                        <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Buy a Home</h3>
                        <Link href="/buyer/down-payment-qualification" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Qualify for Down Payment Boost</Link>
                        <Link href="/buyer" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Down Payment Boost Program</Link>
                        <Link href="/buyer/how-it-works" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">How it Works</Link>
                        <Link href="/buyer/case-studies" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Case Studies</Link>
                        <Link href="/buyer/home-buying-guide" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Home Buying Guide</Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sell Dropdown */}
                <div 
                  className="relative group"
                  onMouseEnter={() => setSellDropdownOpen(true)}
                  onMouseLeave={() => setSellDropdownOpen(false)}
                >
                  <button className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors flex items-center">
                    Sell <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  {sellDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg border z-50">
                      <div className="py-2">
                        <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Sell Your Home</h3>
                        <Link href="/seller/estimate" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Get Home Valuation</Link>
                        <Link href="/seller" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Sell for 1% Commission</Link>
                        <Link href="/seller/instant-home-valuation" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Instant Home Valuation</Link>
                        <Link href="/calculator/home-selling-cost" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Selling Cost Calculator</Link>
                        <Link href="/calculator/commissions" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Commission Calculator</Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Upsize Dropdown */}
                <div 
                  className="relative group"
                  onMouseEnter={() => setUpsizeDropdownOpen(true)}
                  onMouseLeave={() => setUpsizeDropdownOpen(false)}
                >
                  <button className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors flex items-center">
                    Upsize <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  {upsizeDropdownOpen && (
                    <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg border z-50">
                      <div className="py-2">
                        <h3 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Upsize Your Home</h3>
                        <Link href="/upsize" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Upsize for Free</Link>
                        <Link href="/upsize/how-it-works" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">How it Works</Link>
                        <Link href="/calculator/home-affordability" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Affordability Calculator</Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link href="/closed-deals" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  Closed Deals
                </Link>
                
                <Link href="/about" className="text-gray-900 hover:text-primary px-3 py-2 text-sm font-medium transition-colors">
                  About
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+18444389696" className="text-primary hover:text-blue-700 font-medium transition-colors" data-testid="phone-header">
              1-(844) GET-DOWN
            </a>
            <Link href="/buyer/down-payment-qualification">
              <Button data-testid="button-get-started">Get Started</Button>
            </Link>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-primary transition-colors"
              data-testid="button-mobile-menu"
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
            <Link href="/browse-homes" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Browse Homes
            </Link>
            <Link href="/buyer" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Buy
            </Link>
            <Link href="/seller" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Sell
            </Link>
            <Link href="/upsize" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Upsize
            </Link>
            <Link href="/closed-deals" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              Closed Deals
            </Link>
            <Link href="/about" className="block px-3 py-2 text-base font-medium text-gray-900 hover:text-primary transition-colors">
              About
            </Link>
            <div className="border-t pt-4 pb-3">
              <a href="tel:+18444389696" className="block px-3 py-2 text-base font-medium text-primary">
                1-(844) GET-DOWN
              </a>
              <div className="px-3 mt-2">
                <Link href="/buyer/down-payment-qualification">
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