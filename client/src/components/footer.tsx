import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Down</h3>
            <p className="text-gray-300 mb-4">
              Making homeownership accessible with AI-powered search and down payment assistance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Find a Home</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/search" className="hover:text-white transition-colors">Browse Homes</Link>
              </li>
              <li>
                <Link href="/affordability" className="hover:text-white transition-colors">How Much Can I Afford?</Link>
              </li>
              <li>
                <Link href="/pre-qualification" className="hover:text-white transition-colors">Mortgage Pre-Qualification</Link>
              </li>
              <li>
                <Link href="/mortgage-rates" className="hover:text-white transition-colors">Current Mortgage Rates</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Buy a Home</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/down-payment-boost" className="hover:text-white transition-colors">Down Payment Boost Program</Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">How it Works</Link>
              </li>
              <li>
                <Link href="/pre-qualification" className="hover:text-white transition-colors">Qualify for Cash Back</Link>
              </li>
              <li>
                <Link href="/fire-sale" className="hover:text-white transition-colors">Fire Sale Properties</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Tools & Resources</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/affordability" className="hover:text-white transition-colors">Mortgage Calculator</Link>
              </li>
              <li>
                <Link href="/valuation" className="hover:text-white transition-colors">Home Valuation</Link>
              </li>
              <li>
                <Link href="/affordability-map" className="hover:text-white transition-colors">Affordability Map</Link>
              </li>
              <li>
                <Link href="/agents" className="hover:text-white transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2024 Down Real Estate Platform. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
