import { Sparkles, ArrowRight, Play, Star } from 'lucide-react';

export default function HeroSection({ onGetStarted }) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-gray-300">AI-Powered Image to 3D Conversion</span>
            <span className="px-2 py-0.5 rounded-full bg-accent-500/20 text-accent-400 text-xs font-medium">
              New
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Images into{' '}
            <span className="gradient-text">Stunning 3D Art</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Upload any image and watch it transform into beautiful 3D models with AI-powered style transfer.
            Choose from multiple artistic styles and export in various formats.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={onGetStarted}
              className="group px-8 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary-500/25 flex items-center gap-2"
            >
              Start Creating
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-colors flex items-center gap-2">
              <Play className="w-5 h-5 fill-white" />
              Watch Demo
            </button>
          </div>

          {/* Social proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-2 border-slate-900 flex items-center justify-center text-xs text-white font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span>10K+ creators joined</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
              ))}
              <span className="ml-1">4.9/5 rating</span>
            </div>
          </div>
        </div>

        {/* Preview images */}
        <div className="mt-16 relative">
          <div className="flex justify-center items-center gap-4 overflow-hidden">
            <div className="hidden sm:block w-48 h-48 rounded-2xl overflow-hidden opacity-60 -rotate-6 transform">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop"
                alt="Sample"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-64 h-64 rounded-2xl overflow-hidden gradient-border animate-float">
              <img
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=300&fit=crop"
                alt="Featured"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block w-48 h-48 rounded-2xl overflow-hidden opacity-60 rotate-6 transform">
              <img
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop"
                alt="Sample"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Floating badges */}
          <div className="hidden md:block absolute left-1/4 top-0 glass px-4 py-2 rounded-xl animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white text-sm font-medium">AI Enhanced</p>
                <p className="text-gray-400 text-xs">Smart processing</p>
              </div>
            </div>
          </div>

          <div className="hidden md:block absolute right-1/4 bottom-0 glass px-4 py-2 rounded-xl animate-float" style={{ animationDelay: '1s' }}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                <Play className="w-4 h-4 text-white fill-white" />
              </div>
              <div>
                <p className="text-white text-sm font-medium">Real-time Preview</p>
                <p className="text-gray-400 text-xs">Instant results</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
