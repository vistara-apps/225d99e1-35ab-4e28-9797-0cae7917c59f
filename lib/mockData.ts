import { type Sample, type SamplePack } from './types';

export const mockSamples: Sample[] = [
  {
    sampleId: 'sample-1',
    title: 'Select Ingredients',
    artist: 'Deep Groove',
    genre: 'Hip Hop',
    mood: 'Energetic',
    tempo: 95,
    key: 'C',
    sampleType: 'loop',
    audioUrl: '/audio/sample-1.mp3',
    rightsOwnerId: 'owner-1',
    licenseTerms: {
      type: 'basic',
      price: 15.00,
      royaltyPercentage: 10,
      commercialUse: true,
      creditRequired: true
    },
    duration: 32,
    tags: ['groove', 'vintage', 'soulful'],
    price: 15.00
  },
  {
    sampleId: 'sample-2',
    title: 'Corners',
    artist: 'Ceres',
    genre: 'Electronic',
    mood: 'Chill',
    tempo: 120,
    key: 'Am',
    sampleType: 'melody',
    audioUrl: '/audio/sample-2.mp3',
    rightsOwnerId: 'owner-2',
    licenseTerms: {
      type: 'premium',
      price: 25.00,
      royaltyPercentage: 15,
      commercialUse: true,
      creditRequired: false
    },
    duration: 24,
    tags: ['ambient', 'ethereal', 'modern'],
    price: 25.00
  },
  {
    sampleId: 'sample-3',
    title: 'Midnight Vibes',
    artist: 'Lo-Fi Collective',
    genre: 'Lo-fi',
    mood: 'Dreamy',
    tempo: 85,
    key: 'Dm',
    sampleType: 'loop',
    audioUrl: '/audio/sample-3.mp3',
    rightsOwnerId: 'owner-3',
    licenseTerms: {
      type: 'basic',
      price: 12.00,
      royaltyPercentage: 8,
      commercialUse: true,
      creditRequired: true
    },
    duration: 28,
    tags: ['chill', 'nostalgic', 'vinyl'],
    price: 12.00
  },
  {
    sampleId: 'sample-4',
    title: 'Trap Essence',
    artist: 'Beat Machine',
    genre: 'Trap',
    mood: 'Aggressive',
    tempo: 140,
    key: 'F#',
    sampleType: 'drum',
    audioUrl: '/audio/sample-4.mp3',
    rightsOwnerId: 'owner-4',
    licenseTerms: {
      type: 'basic',
      price: 18.00,
      royaltyPercentage: 12,
      commercialUse: true,
      creditRequired: false
    },
    duration: 16,
    tags: ['hard', '808', 'modern'],
    price: 18.00
  },
  {
    sampleId: 'sample-5',
    title: 'Jazz Fusion Keys',
    artist: 'Smooth Operators',
    genre: 'Jazz',
    mood: 'Uplifting',
    tempo: 110,
    key: 'Bb',
    sampleType: 'melody',
    audioUrl: '/audio/sample-5.mp3',
    rightsOwnerId: 'owner-5',
    licenseTerms: {
      type: 'premium',
      price: 30.00,
      royaltyPercentage: 20,
      commercialUse: true,
      creditRequired: true
    },
    duration: 40,
    tags: ['sophisticated', 'keys', 'classic'],
    price: 30.00
  },
  {
    sampleId: 'sample-6',
    title: 'Synthwave Sunset',
    artist: 'Neon Dreams',
    genre: 'Electronic',
    mood: 'Nostalgic',
    tempo: 128,
    key: 'E',
    sampleType: 'loop',
    audioUrl: '/audio/sample-6.mp3',
    rightsOwnerId: 'owner-6',
    licenseTerms: {
      type: 'basic',
      price: 20.00,
      royaltyPercentage: 10,
      commercialUse: true,
      creditRequired: false
    },
    duration: 36,
    tags: ['80s', 'synth', 'retro'],
    price: 20.00
  }
];

export const mockSamplePacks: SamplePack[] = [
  {
    packId: 'pack-1',
    title: '80s Synthwave Essentials',
    description: 'A collection of authentic 80s-inspired synthesizer loops and one-shots perfect for creating that nostalgic synthwave sound.',
    theme: '80s Synthwave',
    samples: mockSamples.slice(0, 3),
    price: 45.00,
    imageUrl: '/images/pack-synthwave.jpg',
    tags: ['synthwave', '80s', 'retro', 'neon']
  },
  {
    packId: 'pack-2',
    title: 'Lo-fi Chill Ingredients',
    description: 'Warm, dusty samples with that perfect lo-fi aesthetic. Includes vinyl crackle, mellow chords, and dreamy melodies.',
    theme: 'Lo-fi Chill',
    samples: mockSamples.slice(2, 5),
    price: 35.00,
    imageUrl: '/images/pack-lofi.jpg',
    tags: ['lo-fi', 'chill', 'vinyl', 'mellow']
  },
  {
    packId: 'pack-3',
    title: 'Trap Kitchen Essentials',
    description: 'Hard-hitting 808s, crisp snares, and melodic elements to cook up your next trap banger.',
    theme: 'Trap Essentials',
    samples: mockSamples.slice(1, 4),
    price: 40.00,
    imageUrl: '/images/pack-trap.jpg',
    tags: ['trap', '808', 'hard', 'modern']
  },
  {
    packId: 'pack-4',
    title: 'Jazz Fusion Flavors',
    description: 'Sophisticated jazz samples with fusion elements. Perfect for adding class and complexity to your productions.',
    theme: 'Jazz Fusion',
    samples: mockSamples.slice(4, 6),
    price: 55.00,
    imageUrl: '/images/pack-jazz.jpg',
    tags: ['jazz', 'fusion', 'sophisticated', 'keys']
  }
];
