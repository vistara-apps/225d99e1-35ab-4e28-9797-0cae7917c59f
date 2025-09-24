# RemixRight - Your Culinary Sampling Platform

A Base Mini App for remix artists to discover, license, and manage music samples with a streamlined creative and legal process.

## Features

- **Intelligent Sample Search & Discovery**: Searchable database with filters for genre, mood, tempo, key, and sample type
- **Curated Sample Packs**: Themed collections of high-quality, pre-cleared samples
- **Instant Rights Licensing**: Streamlined in-frame process to secure sample usage rights
- **Automated Royalty Splits**: Tools to manage royalty splits for co-created remixes

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base L2 with OnchainKit integration
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout
- **Mini App**: MiniKit integration for Base App

## Getting Started

1. **Clone and install dependencies**:
   ```bash
   git clone <repository-url>
   cd remixright
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   # Add your OnchainKit API key
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Base App or browser**:
   - Base App: Add as Mini App
   - Browser: http://localhost:3000

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main discovery page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles and design tokens
├── components/            # React components
│   ├── AppShell.tsx       # Main app layout
│   ├── SampleDiscovery.tsx # Sample search and discovery
│   ├── SampleCard.tsx     # Individual sample display
│   ├── FilterPanel.tsx    # Search filters
│   ├── RecipePanel.tsx    # Project/recipe management
│   ├── RoyaltySplitter.tsx # Royalty management
│   └── ...
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   ├── constants.ts       # App constants
│   └── mockData.ts        # Sample data for development
└── public/                # Static assets
```

## Design System

The app uses a culinary-themed design with warm orange and brown tones:

- **Colors**: Warm orange, spice red, cream, and brown palette
- **Typography**: Modern sans-serif with clear hierarchy
- **Components**: Glass morphism effects with rounded corners
- **Motion**: Smooth transitions with cubic-bezier easing

## Key Components

### SampleDiscovery
Main discovery interface with search, filters, and sample grid.

### SampleCard
Individual sample display with play controls, metadata, and licensing options.

### RecipePanel
Project management interface for building remix "recipes" with samples.

### RoyaltySplitter
Advanced royalty management for collaborators and rights holders.

## Base Mini App Integration

- Uses MiniKitProvider for Base chain integration
- OnchainKit components for wallet and identity
- Optimized for mobile-first Base App experience
- Proper manifest configuration for discovery

## Development

### Adding New Features

1. Create components in `components/` directory
2. Add types to `lib/types.ts`
3. Update mock data in `lib/mockData.ts`
4. Follow existing patterns for styling and state management

### Styling Guidelines

- Use Tailwind CSS classes
- Follow the design system tokens
- Implement proper responsive design
- Use glass morphism effects for panels

## Deployment

The app is designed to be deployed as a Base Mini App:

1. Build the application: `npm run build`
2. Deploy to your hosting platform
3. Configure the Mini App manifest
4. Submit for Base App integration

## License

MIT License - see LICENSE file for details.
