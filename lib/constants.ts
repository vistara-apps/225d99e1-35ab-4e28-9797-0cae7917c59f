export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'Free',
    price: 0,
    features: ['Limited sample searches', 'Basic previews', '3 downloads/month'],
    searchLimit: 10,
    downloadLimit: 3,
  },
  'chefs-kiss': {
    name: "Chef's Kiss",
    price: 15,
    features: ['Unlimited searches', 'Curated packs access', 'Basic licensing'],
    searchLimit: Infinity,
    downloadLimit: 50,
  },
  'master-producer': {
    name: 'Master Producer',
    price: 45,
    features: ['All features', 'Advanced licensing', 'Automated royalty splits', 'Premium support'],
    searchLimit: Infinity,
    downloadLimit: Infinity,
  },
};

export const GENRES = [
  'Hip Hop', 'Electronic', 'Pop', 'Rock', 'Jazz', 'Classical', 
  'R&B', 'Reggae', 'Country', 'Folk', 'Ambient', 'Trap'
];

export const MOODS = [
  'Energetic', 'Chill', 'Dark', 'Uplifting', 'Melancholic', 
  'Aggressive', 'Dreamy', 'Nostalgic', 'Mysterious', 'Playful'
];

export const SAMPLE_TYPES = [
  'Loop', 'One-shot', 'Vocal', 'Drum', 'Melody', 'Bass', 'Chord', 'FX'
];

export const KEYS = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
];

export const TEMPO_RANGES = {
  'Slow (60-90 BPM)': [60, 90],
  'Medium (90-120 BPM)': [90, 120],
  'Fast (120-140 BPM)': [120, 140],
  'Very Fast (140+ BPM)': [140, 200],
};
