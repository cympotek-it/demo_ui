import { useState, useEffect } from 'react';
import { Package, Star, Users, Sparkles, Check, ArrowRight, Zap } from 'lucide-react';
import { bundles, analyzeImageForBundles } from '../data/mockData';

function BundleCard({ bundle, isRecommended }) {
  const [isHovered, setIsHovered] = useState(false);

  const discountedPrice = bundle.discount > 0
    ? (bundle.price * (1 - bundle.discount / 100)).toFixed(2)
    : null;

  return (
    <div
      className={`bundle-card relative rounded-2xl overflow-hidden ${
        isRecommended ? 'gradient-border' : 'border border-white/10'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Recommended badge */}
      {isRecommended && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white text-xs font-medium flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          Recommended
        </div>
      )}

      {/* Discount badge */}
      {bundle.discount > 0 && (
        <div className="absolute top-4 right-4 z-10 px-2 py-1 rounded-lg bg-green-500 text-white text-xs font-bold">
          -{bundle.discount}%
        </div>
      )}

      {/* Thumbnail */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={bundle.thumbnail}
          alt={bundle.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-5 bg-slate-900/80">
        <h3 className="text-lg font-bold text-white mb-1">{bundle.name}</h3>
        <p className="text-sm text-gray-400 mb-4">{bundle.description}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4 text-sm">
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-4 h-4 fill-current" />
            <span>{bundle.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <Users className="w-4 h-4" />
            <span>{bundle.users.toLocaleString()}</span>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-2 mb-4">
          {bundle.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-primary-400 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            {discountedPrice ? (
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">${discountedPrice}</span>
                <span className="text-sm text-gray-500 line-through">${bundle.price}</span>
              </div>
            ) : (
              <span className="text-2xl font-bold text-white">${bundle.price}</span>
            )}
          </div>
          <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
            isRecommended
              ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:opacity-90'
              : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
          }`}>
            Get Bundle
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BundleRecommendations({ uploadedImage }) {
  const [recommendations, setRecommendations] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  useEffect(() => {
    if (uploadedImage && !analysisComplete) {
      setIsAnalyzing(true);
      // Simulate AI analysis
      setTimeout(() => {
        const result = analyzeImageForBundles(uploadedImage);
        setRecommendations(result.recommendations);
        setIsAnalyzing(false);
        setAnalysisComplete(true);
      }, 1500);
    }
  }, [uploadedImage, analysisComplete]);

  const displayBundles = uploadedImage && recommendations.length > 0
    ? [...recommendations, ...bundles.filter(b => !recommendations.find(r => r.id === b.id)).slice(0, 3)]
    : bundles.slice(0, 6);

  return (
    <section id="bundles" className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
            <Package className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              {uploadedImage ? 'Recommended Bundles' : 'Popular Bundles'}
            </h2>
            <p className="text-sm text-gray-400">
              {uploadedImage
                ? 'AI-selected bundles based on your image'
                : 'Enhance your creations with professional tools'}
            </p>
          </div>
        </div>

        {isAnalyzing && (
          <div className="flex items-center gap-2 text-sm text-primary-400">
            <Zap className="w-4 h-4 animate-pulse" />
            <span>Analyzing image...</span>
          </div>
        )}
      </div>

      {/* Analysis indicator */}
      {uploadedImage && analysisComplete && recommendations.length > 0 && (
        <div className="glass rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-primary-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-medium">AI Analysis Complete</h3>
            <p className="text-sm text-gray-400">
              We detected portrait/character elements in your image. Here are the best bundles for your project.
            </p>
          </div>
        </div>
      )}

      {/* Bundle grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayBundles.map((bundle, index) => (
          <BundleCard
            key={bundle.id}
            bundle={bundle}
            isRecommended={uploadedImage && recommendations.find(r => r.id === bundle.id)}
          />
        ))}
      </div>

      {/* View all button */}
      <div className="text-center pt-4">
        <button className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors">
          View All Bundles
        </button>
      </div>
    </section>
  );
}
