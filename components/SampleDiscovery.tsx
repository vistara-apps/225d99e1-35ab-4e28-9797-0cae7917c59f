'use client';

import { useState, useEffect } from 'react';
import { FilterPanel } from './FilterPanel';
import { SampleCard } from './SampleCard';
import { SearchBar } from './SearchBar';
import { SamplePacks } from './SamplePacks';
import { type Sample, type FilterOptions } from '../lib/types';
import { mockSamples, mockSamplePacks } from '../lib/mockData';

export function SampleDiscovery() {
  const [samples, setSamples] = useState<Sample[]>(mockSamples);
  const [filteredSamples, setFilteredSamples] = useState<Sample[]>(mockSamples);
  const [filters, setFilters] = useState<FilterOptions>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'samples' | 'packs'>('samples');
  const [isLoading, setIsLoading] = useState(false);

  // Filter samples based on search and filters
  useEffect(() => {
    let filtered = samples;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(sample =>
        sample.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply other filters
    if (filters.genre) {
      filtered = filtered.filter(sample => sample.genre === filters.genre);
    }
    if (filters.mood) {
      filtered = filtered.filter(sample => sample.mood === filters.mood);
    }
    if (filters.sampleType) {
      filtered = filtered.filter(sample => sample.sampleType === filters.sampleType);
    }
    if (filters.tempo) {
      filtered = filtered.filter(sample => 
        sample.tempo >= filters.tempo![0] && sample.tempo <= filters.tempo![1]
      );
    }
    if (filters.priceRange) {
      filtered = filtered.filter(sample => 
        sample.price >= filters.priceRange![0] && sample.price <= filters.priceRange![1]
      );
    }

    setFilteredSamples(filtered);
  }, [samples, searchQuery, filters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white">
          Remix artists to select ingredients,
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-white/90">
          sample and search-clear sample rights
        </h2>
        <p className="text-white/80 text-lg max-w-2xl mx-auto">
          Search and clear sample rights
        </p>
      </div>

      {/* Search Bar */}
      <SearchBar onSearch={handleSearch} />

      {/* Tabs */}
      <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('samples')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
            activeTab === 'samples'
              ? 'bg-white text-warm-brown'
              : 'text-white hover:text-white/80'
          }`}
        >
          Samples
        </button>
        <button
          onClick={() => setActiveTab('packs')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
            activeTab === 'packs'
              ? 'bg-white text-warm-brown'
              : 'text-white hover:text-white/80'
          }`}
        >
          Curated Packs
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters Sidebar */}
        <div className="lg:w-64">
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {activeTab === 'samples' ? (
            <div className="space-y-4">
              {/* Results Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  Samplers ({filteredSamples.length} results)
                </h3>
                <select className="input-field text-sm">
                  <option>Sort by Relevance</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Most Popular</option>
                </select>
              </div>

              {/* Sample Grid */}
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="glass-effect rounded-lg p-4 animate-pulse">
                      <div className="h-16 bg-white/20 rounded mb-3"></div>
                      <div className="h-4 bg-white/20 rounded mb-2"></div>
                      <div className="h-3 bg-white/20 rounded w-2/3"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSamples.map((sample) => (
                    <SampleCard
                      key={sample.sampleId}
                      sample={sample}
                      variant="default"
                    />
                  ))}
                </div>
              )}

              {filteredSamples.length === 0 && !isLoading && (
                <div className="text-center py-12">
                  <div className="text-white/60 text-lg mb-2">No samples found</div>
                  <p className="text-white/40">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          ) : (
            <SamplePacks packs={mockSamplePacks} />
          )}
        </div>
      </div>
    </div>
  );
}
