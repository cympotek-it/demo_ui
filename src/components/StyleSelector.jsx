import { Check, Palette } from 'lucide-react';
import { stylePresets } from '../data/mockData';

export default function StyleSelector({ selectedStyle, onStyleSelect }) {
  const categories = [...new Set(stylePresets.map(s => s.category))];

  return (
    <div id="styles" className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500/20 to-primary-500/20 flex items-center justify-center">
          <Palette className="w-5 h-5 text-accent-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Choose a Style</h2>
          <p className="text-sm text-gray-400">Select an artistic style for your 3D transformation</p>
        </div>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        <button className="px-4 py-1.5 rounded-full text-xs font-medium bg-primary-500/20 text-primary-400 border border-primary-500/30">
          All Styles
        </button>
        {categories.map(category => (
          <button
            key={category}
            className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white transition-colors"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Style grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {stylePresets.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleSelect(style)}
            className={`style-card relative group overflow-hidden rounded-xl border-2 text-left ${
              selectedStyle?.id === style.id
                ? 'selected border-primary-500'
                : 'border-transparent hover:border-white/20'
            }`}
          >
            {/* Thumbnail */}
            <div className="aspect-square relative">
              <img
                src={style.thumbnail}
                alt={style.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Selected indicator */}
              {selectedStyle?.id === style.id && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}

              {/* Color dots */}
              <div className="absolute top-2 left-2 flex gap-1">
                {style.colors.map((color, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full border border-white/30"
                    style={{ backgroundColor: color }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <h3 className="text-sm font-semibold text-white">{style.name}</h3>
              <p className="text-xs text-gray-400 line-clamp-1">{style.description}</p>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-500/20 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </button>
        ))}
      </div>
    </div>
  );
}
