export interface Fragrance {
  id: string
  name: string
  brand: string
  notes: {
    top: string[]
    middle: string[]
    base: string[]
  }
  longevity: number // 1-10 scale
  projection: 'intimate' | 'moderate' | 'strong' | 'beast'
  seasonality: string[]
  category: string
  gender: 'masculine' | 'feminine' | 'unisex'
  price: number
  image: string
  description: string
  whenToWear: string
  story: string
}

export const fragrances: Fragrance[] = [
  {
    id: 'ombre-leather',
    name: 'Ombre Leather',
    brand: 'Tom Ford',
    notes: {
      top: ['Cardamom', 'Violet Leaf'],
      middle: ['Leather', 'Jasmine Sambac'],
      base: ['Amber', 'Moss', 'Patchouli']
    },
    longevity: 8,
    projection: 'strong',
    seasonality: ['Fall', 'Winter'],
    category: 'Woody Leather',
    gender: 'unisex',
    price: 185,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80',
    description: 'A masterful composition that opens with an intoxicating cardamom spice, quickly revealing the heart of rich, supple leather wrapped in delicate jasmine sambac.',
    whenToWear: 'Evening occasions, formal events, or whenever you want to make a lasting impression. Perfect for cooler weather when its warmth can truly envelop you.',
    story: 'Ombre Leather represents Tom Ford\'s vision of the American frontier reimagined through the lens of luxury. It captures the raw sensuality of leather while maintaining an undeniable elegance that transcends gender and occasion.'
  },
  {
    id: 'bleu-de-chanel',
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    notes: {
      top: ['Citrus', 'Mint', 'Pink Pepper'],
      middle: ['Grapefruit', 'Ginger', 'Nutmeg'],
      base: ['Incense', 'Vetiver', 'Cedar', 'Sandalwood']
    },
    longevity: 7,
    projection: 'moderate',
    seasonality: ['Spring', 'Summer', 'Fall'],
    category: 'Fresh Woody',
    gender: 'masculine',
    price: 155,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80',
    description: 'A woody aromatic fragrance that embodies freedom and determination. Its fresh top notes give way to a complex heart of spices and woods.',
    whenToWear: 'Versatile enough for office wear yet sophisticated for evening occasions. A true signature scent that works year-round.',
    story: 'Created by Jacques Polge, Bleu de Chanel represents the indefinable nature of a man who defies convention. It\'s a fragrance that doesn\'t shout but rather speaks with quiet confidence.'
  },
  {
    id: 'baccarat-rouge-540',
    name: 'Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian',
    notes: {
      top: ['Saffron', 'Jasmine'],
      middle: ['Amberwood', 'Maison Francis Kurkdjian Amber'],
      base: ['Fir Resin', 'Cedar']
    },
    longevity: 10,
    projection: 'beast',
    seasonality: ['Fall', 'Winter', 'Spring'],
    category: 'Oriental Floral',
    gender: 'unisex',
    price: 325,
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80',
    description: 'An alchemy of saffron and jasmine with a cedar-tinged amber that creates an intoxicating, crystalline aura around the wearer.',
    whenToWear: 'Special occasions where you want to be remembered. The unique sillage makes it perfect for evening events and intimate gatherings.',
    story: 'Created to celebrate Baccarat\'s 250th anniversary, this fragrance captures the essence of the legendary crystal house. Its luminous amber and crystalline saffron evoke the precious materials and fire of the legendary glassworks.'
  },
  {
    id: 'aventus',
    name: 'Aventus',
    brand: 'Creed',
    notes: {
      top: ['Pineapple', 'Bergamot', 'Black Currant', 'Apple'],
      middle: ['Birch', 'Jasmine', 'Rose', 'Patchouli'],
      base: ['Musk', 'Oak Moss', 'Ambergris', 'Vanilla']
    },
    longevity: 8,
    projection: 'strong',
    seasonality: ['Spring', 'Summer', 'Fall'],
    category: 'Fruity Chypre',
    gender: 'masculine',
    price: 445,
    image: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=800&q=80',
    description: 'A celebratory declaration of success, power, and vision. The bold opening of fruity notes transitions to a smoky, woody dry down.',
    whenToWear: 'Business meetings, celebrations of achievement, or any moment that calls for confidence. Best in moderate weather.',
    story: 'Inspired by the dramatic life of Emperor Napoleon, Aventus celebrates strength, vision, and success. Each ingredient represents a facet of this legendary figure\'s character.'
  },
  {
    id: 'la-nuit-de-lhomme',
    name: 'La Nuit de L\'Homme',
    brand: 'Yves Saint Laurent',
    notes: {
      top: ['Cardamom', 'Bergamot', 'Lavender'],
      middle: ['Cedar', 'Lavender'],
      base: ['Vetiver', 'Caraway', 'Coumarin']
    },
    longevity: 6,
    projection: 'intimate',
    seasonality: ['Fall', 'Winter', 'Spring'],
    category: 'Spicy Woody',
    gender: 'masculine',
    price: 102,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
    description: 'A magnetic and bold fragrance with an elegant contrast of intensity and freshness. The spicy cardamom dances with fresh lavender.',
    whenToWear: 'Date nights, intimate dinners, evening social events. Its close projection creates an alluring personal aura.',
    story: 'La Nuit de L\'Homme captures the tension between restraint and abandon, creating a scent that is both mysterious and inviting. It embodies the modern seducer.'
  },
  {
    id: 'santal-33',
    name: 'Santal 33',
    brand: 'Le Labo',
    notes: {
      top: ['Cardamom', 'Iris', 'Violet'],
      middle: ['Ambrox', 'Australian Sandalwood'],
      base: ['Cedarwood', 'Leather', 'Musk']
    },
    longevity: 9,
    projection: 'moderate',
    seasonality: ['Fall', 'Winter', 'Spring', 'Summer'],
    category: 'Woody Aromatic',
    gender: 'unisex',
    price: 295,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80',
    description: 'An addictive smoky wood scent that evokes the warmth of a campfire in the American West. Sandalwood is transformed into something entirely new.',
    whenToWear: 'Any occasion that calls for understated sophistication. Its versatility makes it a true year-round signature scent.',
    story: 'Santal 33 began as a custom scent for a select few before becoming a phenomenon. It represents the soul of the American West reimagined as an olfactory adventure.'
  },
  {
    id: 'delina',
    name: 'Delina',
    brand: 'Parfums de Marly',
    notes: {
      top: ['Lychee', 'Rhubarb', 'Bergamot', 'Nutmeg'],
      middle: ['Turkish Rose', 'Peony', 'Vanilla'],
      base: ['Cashmeran', 'Sandalwood', 'Cedarwood', 'Musk']
    },
    longevity: 8,
    projection: 'strong',
    seasonality: ['Spring', 'Summer', 'Fall'],
    category: 'Floral Rose',
    gender: 'feminine',
    price: 310,
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=80',
    description: 'A sophisticated floral fragrance that combines Turkish roses with exotic lychee and creamy cashmeran for modern femininity.',
    whenToWear: 'Daytime elegance, garden parties, romantic evenings. Its floral heart makes it perfect for spring and summer occasions.',
    story: 'Named after a noble woman at the court of King Louis XV, Delina embodies feminine elegance with a contemporary twist. It\'s a fragrance for the modern princess.'
  },
  {
    id: 'tobacco-vanille',
    name: 'Tobacco Vanille',
    brand: 'Tom Ford',
    notes: {
      top: ['Tobacco Leaf', 'Spicy Notes'],
      middle: ['Vanilla', 'Cacao', 'Tonka Bean'],
      base: ['Dried Fruits', 'Wood Sap']
    },
    longevity: 10,
    projection: 'beast',
    seasonality: ['Fall', 'Winter'],
    category: 'Oriental Spicy',
    gender: 'unisex',
    price: 255,
    image: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=800&q=80',
    description: 'Opulent. Warm. Iconic. A luxurious interpretation of tobacco and aromatic spices laced with vanilla and cacao.',
    whenToWear: 'Cold winter evenings, formal events, holidays. Its warmth and richness demand cooler temperatures.',
    story: 'Part of Tom Ford\'s Private Blend collection, Tobacco Vanille is a modern take on the gentleman\'s club. It captures the essence of refined rebellion.'
  },
  {
    id: 'noir-extreme',
    name: 'Noir Extreme',
    brand: 'Tom Ford',
    notes: {
      top: ['Mandarin', 'Saffron', 'Cardamom', 'Nutmeg'],
      middle: ['Rose Absolute', 'Jasmine', 'Orange Blossom'],
      base: ['Amber', 'Sandalwood', 'Vanilla', 'Woody Notes']
    },
    longevity: 7,
    projection: 'moderate',
    seasonality: ['Fall', 'Winter'],
    category: 'Oriental Woody',
    gender: 'masculine',
    price: 145,
    image: 'https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=800&q=80',
    description: 'A rich Oriental expression that combines the warmth of amber and sandalwood with precious spices and flowers.',
    whenToWear: 'Evening events, special occasions, cooler months when the oriental notes can bloom properly.',
    story: 'Noir Extreme pushes the boundaries of the original Tom Ford Noir, amplifying its sensuality and depth for those who dare to be bold.'
  },
  {
    id: 'lost-cherry',
    name: 'Lost Cherry',
    brand: 'Tom Ford',
    notes: {
      top: ['Black Cherry', 'Bitter Almond Liqueur'],
      middle: ['Sour Cherry', 'Turkish Rose', 'Jasmine Sambac'],
      base: ['Peru Balsam', 'Roasted Tonka', 'Sandalwood', 'Cedar']
    },
    longevity: 7,
    projection: 'moderate',
    seasonality: ['Fall', 'Winter', 'Spring'],
    category: 'Gourmand Fruity',
    gender: 'unisex',
    price: 355,
    image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?w=800&q=80',
    description: 'A full-bodied cherry liqueur coulis is wrapped in sensual roasted tonka and sandalwood for an intoxicating gourmand experience.',
    whenToWear: 'Evening occasions, romantic dates, moments when you want to make a bold statement.',
    story: 'Lost Cherry explores the dichotomy of innocence and hedonism. Its playful cherry note conceals a darker, more sensual core.'
  },
  {
    id: 'wood-sage-sea-salt',
    name: 'Wood Sage & Sea Salt',
    brand: 'Jo Malone London',
    notes: {
      top: ['Ambrette Seeds'],
      middle: ['Sea Salt'],
      base: ['Sage', 'Driftwood']
    },
    longevity: 4,
    projection: 'intimate',
    seasonality: ['Spring', 'Summer'],
    category: 'Fresh Aquatic',
    gender: 'unisex',
    price: 145,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80',
    description: 'Escape the everyday with this earthy, fresh scent that evokes windswept shores and a perfect day by the sea.',
    whenToWear: 'Casual daytime wear, beach trips, spring and summer days when you want a clean, natural aura.',
    story: 'Inspired by the British coastline, this fragrance captures the freedom of the shoreline where sea salt mingles with sage on weathered driftwood.'
  },
  {
    id: 'rose-prick',
    name: 'Rose Prick',
    brand: 'Tom Ford',
    notes: {
      top: ['May Rose', 'Turkish Rose', 'Rose de Mai'],
      middle: ['Bulgarian Rose', 'Sichuan Pepper', 'Turmeric'],
      base: ['Tonka Bean', 'Patchouli']
    },
    longevity: 8,
    projection: 'strong',
    seasonality: ['Spring', 'Fall'],
    category: 'Floral Rose',
    gender: 'unisex',
    price: 355,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    description: 'A three-dimensional rose garden in full bloom, featuring the prickly thorns that protect nature\'s most prized flower.',
    whenToWear: 'Garden parties, sophisticated lunches, any occasion calling for bold floral elegance.',
    story: 'Rose Prick captures the full rose experience - not just the bloom, but the thorns and leaves that make it so precious and protected.'
  }
]

export const categories = [
  { name: 'Fresh', slug: 'fresh', description: 'Clean, invigorating scents with citrus and aquatic notes' },
  { name: 'Woody', slug: 'woody', description: 'Warm, earthy fragrances built on sandalwood, cedar, and vetiver' },
  { name: 'Oriental', slug: 'oriental', description: 'Rich, opulent scents featuring amber, vanilla, and exotic spices' },
  { name: 'Floral', slug: 'floral', description: 'Elegant compositions centered on rose, jasmine, and tuberose' },
  { name: 'Niche Exclusives', slug: 'niche', description: 'Rare, hard-to-find fragrances from artisan perfume houses' }
]

export const brands = [
  'Tom Ford',
  'Chanel',
  'Maison Francis Kurkdjian',
  'Creed',
  'Yves Saint Laurent',
  'Le Labo',
  'Parfums de Marly',
  'Jo Malone London',
  'Byredo',
  'Diptyque'
]

export const editorialStories = [
  {
    id: 'art-of-niche',
    title: 'The Art of Niche Perfumery',
    excerpt: 'Exploring the craftsmanship behind the world\'s most exclusive fragrances.',
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80',
    category: 'Craft'
  },
  {
    id: 'leather-notes',
    title: 'Understanding Leather Notes',
    excerpt: 'From raw and animalic to smooth and refined, leather transforms any composition.',
    image: 'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?w=800&q=80',
    category: 'Education'
  },
  {
    id: 'seasonal-rotation',
    title: 'Building a Seasonal Rotation',
    excerpt: 'How to curate a fragrance wardrobe that evolves with the weather.',
    image: 'https://images.unsplash.com/photo-1595535873420-a599195b3f4a?w=800&q=80',
    category: 'Guide'
  }
]
