'use client';

import { useState } from 'react';
import { Navigation } from './Navigation';
import { UserProfile } from './UserProfile';
import { cn } from '../lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-warm-orange via-orange-400 to-warm-brown">
      {/* Header */}
      <header className={cn(
        'sticky top-0 z-50 border-b border-white/20',
        variant === 'glass' ? 'glass-effect' : 'bg-white/10 backdrop-blur-md'
      )}>
        <div className="w-full max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <h1 className="text-xl font-bold text-white">RemixRight</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <Navigation />
            </div>

            {/* User Profile */}
            <div className="flex items-center space-x-4">
              <UserProfile />
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md bg-white/20 text-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
              <Navigation mobile />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/20 bg-white/5">
        <div className="w-full max-w-7xl mx-auto px-4 py-6">
          <div className="text-center text-white/70 text-sm">
            <p>&copy; 2024 RemixRight. Cook up your next hit remix.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
