'use client';

import { useState } from 'react';
import { Play, Pause, Plus, Check, Star, Clock, Music } from 'lucide-react';
import { type Sample } from '../lib/types';
import { formatDuration, formatPrice, cn } from '../lib/utils';
import { CuePlayer } from './CuePlayer';
import { LicenseButton } from './LicenseButton';

interface SampleCardProps {
  sample: Sample;
  variant?: 'default' | 'compact';
  onAddToRecipe?: (sample: Sample) => void;
  isInRecipe?: boolean;
}

export function SampleCard({ 
  sample, 
  variant = 'default', 
  onAddToRecipe,
  isInRecipe = false 
}: SampleCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLicenseModal, setShowLicenseModal] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // In a real app, this would control audio playback
  };

  const handleAddToRecipe = () => {
    if (onAddToRecipe && !isInRecipe) {
      onAddToRecipe(sample);
    }
  };

  if (variant === 'compact') {
    return (
      <div className="glass-effect rounded-lg p-3 hover:bg-white/20 transition-colors duration-200">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-warm-orange to-spice-red rounded-lg flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <button
              onClick={handlePlayPause}
              className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
            >
              {isPlaying ? (
                <Pause className="w-3 h-3 text-warm-brown" />
              ) : (
                <Play className="w-3 h-3 text-warm-brown ml-0.5" />
              )}
            </button>
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-white truncate">{sample.title}</h4>
            <p className="text-sm text-white/70 truncate">{sample.artist}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded">
                {sample.genre}
              </span>
              <span className="text-xs text-white/60">
                {formatDuration(sample.duration)}
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <p className="font-semibold text-white">{formatPrice(sample.price)}</p>
            <button
              onClick={handleAddToRecipe}
              disabled={isInRecipe}
              className={cn(
                'mt-1 p-1 rounded-md transition-colors duration-200',
                isInRecipe
                  ? 'bg-accent text-white cursor-not-allowed'
                  : 'bg-white/20 text-white hover:bg-white/30'
              )}
            >
              {isInRecipe ? (
                <Check className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-lg p-4 hover:bg-white/20 transition-all duration-200 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-white group-hover:text-white/90 transition-colors duration-200">
            {sample.title}
          </h3>
          <p className="text-sm text-white/70 mt-1">{sample.artist}</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-white/80">4.8</span>
          </div>
          <span className="font-semibold text-white">{formatPrice(sample.price)}</span>
        </div>
      </div>

      {/* Waveform/Visual */}
      <div className="relative mb-4">
        <div className="h-16 bg-gradient-to-r from-warm-orange/30 to-spice-red/30 rounded-lg flex items-center justify-center border border-white/20">
          <div className="flex items-center space-x-1">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-1 bg-white/60 rounded-full transition-all duration-200',
                  isPlaying && 'animate-pulse',
                )}
                style={{
                  height: `${Math.random() * 32 + 8}px`,
                  animationDelay: `${i * 50}ms`
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Play Button Overlay */}
        <button
          onClick={handlePlayPause}
          className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200">
            {isPlaying ? (
              <Pause className="w-6 h-6 text-warm-brown" />
            ) : (
              <Play className="w-6 h-6 text-warm-brown ml-1" />
            )}
          </div>
        </button>
      </div>

      {/* Metadata */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-sm text-white/70">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(sample.duration)}</span>
          </div>
          <span>{sample.tempo} BPM</span>
          <span>Key: {sample.key}</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="text-xs bg-white/20 text-white px-2 py-1 rounded">
          {sample.genre}
        </span>
        <span className="text-xs bg-white/20 text-white px-2 py-1 rounded">
          {sample.mood}
        </span>
        <span className="text-xs bg-white/20 text-white px-2 py-1 rounded">
          {sample.sampleType}
        </span>
        {sample.tags.slice(0, 2).map(tag => (
          <span key={tag} className="text-xs bg-white/10 text-white/80 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handleAddToRecipe}
          disabled={isInRecipe}
          className={cn(
            'flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200',
            isInRecipe
              ? 'bg-accent text-white cursor-not-allowed'
              : 'bg-white/20 text-white hover:bg-white/30'
          )}
        >
          {isInRecipe ? (
            <>
              <Check className="w-4 h-4 inline mr-2" />
              In Recipe
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 inline mr-2" />
              Add to Recipe
            </>
          )}
        </button>
        
        <LicenseButton
          sample={sample}
          variant="secondary"
          onLicense={() => setShowLicenseModal(true)}
        />
      </div>

      {/* Cue Player (hidden, would be used for audio playback) */}
      <CuePlayer
        audioUrl={sample.audioUrl}
        isPlaying={isPlaying}
        onPlayStateChange={setIsPlaying}
        variant="default"
      />
    </div>
  );
}
