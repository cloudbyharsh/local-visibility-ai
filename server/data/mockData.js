const mockProfiles = [
  {
    id: '1',
    name: 'The Coffee Corner',
    type: 'Coffee Shop',
    location: '123 Main St, Toronto, ON',
    phone: '+1 (416) 555-0101',
    website: 'https://coffeecorner.ca',
    rating: 4.5,
    reviewCount: 128,
    photoCount: 34,
    postFrequency: 3,
    description: 'Cozy neighborhood coffee shop serving specialty brews and fresh pastries.',
    coverPhoto: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800'
  },
  {
    id: '2',
    name: 'TechFix Pro',
    type: 'Electronics Repair',
    location: '456 King St W, Toronto, ON',
    phone: '+1 (416) 555-0202',
    website: 'https://techfixpro.ca',
    rating: 4.2,
    reviewCount: 67,
    photoCount: 12,
    postFrequency: 1,
    description: 'Fast and reliable electronics repair for all devices.',
    coverPhoto: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'
  },
  {
    id: '3',
    name: 'Green Garden Nursery',
    type: 'Garden Center',
    location: '789 Queen St E, Toronto, ON',
    phone: '+1 (416) 555-0303',
    website: 'https://greengardenTO.ca',
    rating: 4.8,
    reviewCount: 203,
    photoCount: 87,
    postFrequency: 5,
    description: 'Your local destination for plants, seeds, and gardening supplies.',
    coverPhoto: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800'
  }
];

const mockCompetitors = {
  '1': [
    { name: 'Brew & Bean', rating: 4.3, reviewCount: 89, postFrequency: 2, distance: '0.3 km' },
    { name: 'Morning Grind', rating: 4.1, reviewCount: 54, postFrequency: 1, distance: '0.7 km' },
    { name: 'Espresso Express', rating: 4.6, reviewCount: 156, postFrequency: 4, distance: '1.2 km' },
    { name: 'The Daily Roast', rating: 3.9, reviewCount: 43, postFrequency: 2, distance: '1.5 km' }
  ],
  '2': [
    { name: 'iRepair Hub', rating: 4.0, reviewCount: 45, postFrequency: 1, distance: '0.5 km' },
    { name: 'QuickFix Electronics', rating: 3.8, reviewCount: 32, postFrequency: 0, distance: '0.9 km' },
    { name: 'Tech Wizards', rating: 4.4, reviewCount: 78, postFrequency: 2, distance: '1.1 km' }
  ],
  '3': [
    { name: 'City Blooms', rating: 4.5, reviewCount: 134, postFrequency: 3, distance: '0.8 km' },
    { name: 'Urban Roots', rating: 4.2, reviewCount: 98, postFrequency: 4, distance: '1.3 km' },
    { name: 'Petal & Leaf', rating: 4.7, reviewCount: 167, postFrequency: 6, distance: '1.8 km' }
  ]
};

module.exports = { mockProfiles, mockCompetitors };
