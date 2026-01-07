import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl blur opacity-30"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">Image to 3D</h1>
              <p className="text-xs text-gray-400 -mt-1">AI Style Transfer</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#create" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Create
            </a>
            <a href="#styles" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Styles
            </a>
            <a href="#bundles" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Bundles
            </a>
            <a href="#gallery" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Gallery
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Sign In
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg hover:opacity-90 transition-opacity">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col gap-4">
              <a href="#create" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                Create
              </a>
              <a href="#styles" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                Styles
              </a>
              <a href="#bundles" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                Bundles
              </a>
              <a href="#gallery" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                Gallery
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-white/10">
                <button className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors text-left">
                  Sign In
                </button>
                <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg hover:opacity-90 transition-opacity">
                  Get Started
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
