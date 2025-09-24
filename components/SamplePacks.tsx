'use client';

import { useState } from 'react';
import { Package, Play, Pause, Download, Star } from 'lucide-react';
import { type SamplePack } from '../lib/types';
import { formatPrice, cn } from '../lib/utils';

interface SamplePacksProps {
  packs: SamplePack[];
}

export function SamplePacks({ packs }: SamplePacksProps) {
  const [selectedPack, setSelectedPack] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <Package className="w-5 h-5 mr-2" />
          Curated Sample Packs
        </h3>
        <select className="input-field text-sm">
          <option>All Themes</option>
          <option>80s Synthwave</option>
          <option>Lo-fi Chill</option>
          <option>Trap Essentials</option>
          <option>Jazz Fusion</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packs.map((pack) => (
          <SamplePackCard
            key={pack.packId}
            pack={pack}
            isSelected={selectedPack === pack.packId}
            onSelect={() => setSelectedPack(selectedPack === pack.packId ? null : pack.packId)}
          />
        ))}
      </div>
    </div>
  );
}

interface SamplePackCardProps {
  pack: SamplePack;
  isSelected: boolean;
  onSelect: () => void;
}

function SamplePackCard({ pack, isSelected, onSelect }: SamplePackCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className={cn(
      'glass-effect rounded-lg overflow-hidden hover:bg-white/20 transition-all duration-200 cursor-pointer',
      isSelected && 'ring-2 ring-accent'
    )}>
      {/* Pack Image */}
      <div className="relative h-48 bg-gradient-to-br from-warm-orange to-spice-red">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Package className="w-12 h-12 text-white/80 mx-auto mb-2" />
            <p className="text-white/60 text-sm">{pack.samples.length} samples</p>
          </div>
        </div>
        
        {/* Play Button Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsPlaying(!isPlaying);
          }}
          className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200"
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200">
            {isPlaying ? (
              <Pause className="w-8 h-8 text-warm-brown" />
            ) : (
              <Play className="w-8 h-8 text-warm-brown ml-1" />
            )}
          </div>
        </button>

        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-black/50 text-white px-2 py-1 rounded-md text-sm font-semibold">
          {formatPrice(pack.price)}
        </div>
      </div>

      {/* Pack Info */}
      <div className="p-4" onClick={onSelect}>
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-semibold text-white text-lg">{pack.title}</h4>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-white/80">4.9</span>
          </div>
        </div>
        
        <p className="text-white/70 text-sm mb-3 line-clamp-2">
          {pack.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          <span className="text-xs bg-white/20 text-white px-2 py-1 rounded">
            {pack.theme}
          </span>
          {pack.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button className="flex-1 bg-accent hover:bg-accent/90 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 flex items-center justify-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Get Pack</span>
          </button>
          <button className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-md transition-colors duration-200">
            <Play className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expanded Sample List */}
      {isSelected && (
        <div className="border-t border-white/20 bg-white/5 p-4">
          <h5 className="font-medium text-white mb-3">Samples in this pack:</h5>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {pack.samples.slice(0, 5).map((sample) => (
              <div key={sample.sampleId} className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-white">{sample.title}</span>
                  <span className="text-white/60 ml-2">by {sample.artist}</span>
                </div>
                <span className="text-white/60">{sample.tempo} BPM</span>
              </div>
            ))}
            {pack.samples.length > 5 && (
              <p className="text-white/60 text-xs">
                +{pack.samples.length - 5} more samples
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
