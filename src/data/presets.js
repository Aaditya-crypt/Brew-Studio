const photo = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=75`;

export const PRESETS = [
  {
    id: 'espresso',
    name: 'Espresso',
    duration: 30,
    description: 'A short, intense shot with a rich golden crema.',
    image: photo('1777558578066-44266564ee65'),
  },
  {
    id: 'french-press',
    name: 'French Press',
    duration: 240,
    description: 'Full-bodied and smooth from a slow, patient steep.',
    image: photo('1770180451210-1722e7fd1c0c'),
  },
  {
    id: 'aeropress',
    name: 'AeroPress',
    duration: 120,
    description: 'A clean, bright cup with very little bitterness.',
    image: photo('1783351583601-f9a0fd43e658'),
  },
];

export const getPreset = (id) => PRESETS.find((p) => p.id === id) ?? PRESETS[0];
