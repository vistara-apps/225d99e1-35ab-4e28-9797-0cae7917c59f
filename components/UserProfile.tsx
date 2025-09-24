'use client';

import { useState } from 'react';
import { useOnchainKit } from '@coinbase/onchainkit';

export function UserProfile() {
  const onchainKit = useOnchainKit();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // For now, use mock data since MiniKit context is not available
  const displayName = 'Chef';
  const avatar = null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center space-x-2 bg-white/20 rounded-full px-3 py-2 text-white hover:bg-white/30 transition-colors duration-200"
      >
        {avatar ? (
          <img
            src={avatar}
            alt={displayName}
            className="w-6 h-6 rounded-full"
          />
        ) : (
          <div className="w-6 h-6 bg-white/40 rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold">
              {displayName.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        <span className="text-sm font-medium">{displayName}</span>
        <svg 
          className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-48 glass-effect rounded-md shadow-lg py-2 z-50">
          <div className="px-4 py-2 border-b border-white/20">
            <p className="text-sm text-white font-medium">{displayName}</p>
            <p className="text-xs text-white/70">Free Tier</p>
          </div>
          
          <a href="/profile" className="block px-4 py-2 text-sm text-white hover:bg-white/10">
            Profile Settings
          </a>
          <a href="/subscription" className="block px-4 py-2 text-sm text-white hover:bg-white/10">
            Upgrade Plan
          </a>
          <a href="/recipes" className="block px-4 py-2 text-sm text-white hover:bg-white/10">
            My Recipes
          </a>
          <hr className="border-white/20 my-2" />
          <button className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10">
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
