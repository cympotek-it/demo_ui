import { useState } from 'react';
import { Heart, Eye, Play, Filter, Grid, LayoutGrid, Trophy, Clock, TrendingUp, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { showcaseItems } from '../data/mockData';

function GalleryItem({ item, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div
      className="gallery-item relative group rounded-2xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(item)}
    >
      {/* Image */}
      <div className="aspect-square relative overflow-hidden">
        <img
          src={isHovered ? item.styledImage : item.originalImage}
          alt={item.title}
          className="w-full h-full object-cover transition-all duration-500"
        />

        {/* Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Style badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
              {item.style}
            </span>
          </div>

          {/* Demo badge */}
          {item.isDemo && (
            <div className="absolute top-3 right-3">
              <span className="px-2 py-1 rounded-lg bg-accent-500/80 text-white text-xs font-medium flex items-center gap-1">
                <Trophy className="w-3 h-3" />
                Demo
              </span>
            </div>
          )}

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-transform hover:scale-110">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src={item.authorAvatar}
                  alt={item.author}
                  className="w-6 h-6 rounded-full border border-white/30"
                />
                <span className="text-gray-300 text-xs">{item.author}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-300">
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {item.views > 1000 ? `${(item.views/1000).toFixed(1)}k` : item.views}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsLiked(!isLiked);
                  }}
                  className={`flex items-center gap-1 transition-colors ${
                    isLiked ? 'text-red-400' : 'hover:text-red-400'
                  }`}
                >
                  <Heart className={`w-3 h-3 ${isLiked ? 'fill-current' : ''}`} />
                  {isLiked ? item.likes + 1 : item.likes}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LightboxModal({ item, onClose, onNext, onPrev }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="max-w-4xl w-full">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Original */}
          <div className="space-y-2">
            <span className="text-sm text-gray-400">Original</span>
            <div className="rounded-xl overflow-hidden">
              <img
                src={item.originalImage}
                alt="Original"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>

          {/* Styled */}
          <div className="space-y-2">
            <span className="text-sm text-gray-400">Styled ({item.style})</span>
            <div className="rounded-xl overflow-hidden gradient-border">
              <img
                src={item.styledImage}
                alt="Styled"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="mt-6 glass rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={item.authorAvatar}
                alt={item.author}
                className="w-10 h-10 rounded-full border-2 border-primary-500"
              />
              <div>
                <h3 className="text-white font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-400">by {item.author}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {item.views.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  {item.likes.toLocaleString()}
                </span>
              </div>
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-medium hover:opacity-90 transition-opacity">
                Try This Style
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShowcaseGallery() {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('trending');
  const [selectedItem, setSelectedItem] = useState(null);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'demo', label: 'Official Demos' },
    { id: 'community', label: 'Community' },
  ];

  const sortOptions = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'recent', label: 'Recent', icon: Clock },
    { id: 'popular', label: 'Most Liked', icon: Heart },
  ];

  const filteredItems = showcaseItems.filter(item => {
    if (filter === 'demo') return item.isDemo;
    if (filter === 'community') return !item.isDemo;
    return true;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortBy === 'popular') return b.likes - a.likes;
    return b.views - a.views; // trending
  });

  const handleNext = () => {
    const currentIndex = sortedItems.findIndex(item => item.id === selectedItem.id);
    const nextIndex = (currentIndex + 1) % sortedItems.length;
    setSelectedItem(sortedItems[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = sortedItems.findIndex(item => item.id === selectedItem.id);
    const prevIndex = (currentIndex - 1 + sortedItems.length) % sortedItems.length;
    setSelectedItem(sortedItems[prevIndex]);
  };

  return (
    <section id="gallery" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center">
            <LayoutGrid className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Showcase Gallery</h2>
            <p className="text-sm text-gray-400">Explore demos and community creations</p>
          </div>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Filter buttons */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-white/5">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  filter === f.id
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {sortOptions.map(option => (
              <option key={option.id} value={option.id} className="bg-slate-900">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {sortedItems.map((item) => (
          <GalleryItem
            key={item.id}
            item={item}
            onClick={setSelectedItem}
          />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-4">
        <button className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors">
          Load More
        </button>
      </div>

      {/* Lightbox */}
      <LightboxModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
}
