'use client';

import { cn } from '../lib/utils';

interface NavigationProps {
  mobile?: boolean;
}

export function Navigation({ mobile = false }: NavigationProps) {
  const navItems = [
    { label: 'Discover', href: '/', active: true },
    { label: 'Licensing', href: '/licensing' },
    { label: 'Recipes', href: '/recipes' },
    { label: 'Royalties', href: '/royalties' },
  ];

  return (
    <nav className={cn(
      mobile ? 'flex flex-col space-y-2' : 'flex items-center space-x-6'
    )}>
      {navItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className={cn(
            'text-white/80 hover:text-white transition-colors duration-200 px-3 py-2 rounded-md',
            item.active && 'bg-white/20 text-white',
            mobile && 'block'
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
