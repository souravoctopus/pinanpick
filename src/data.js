// All business details live here.
// Change text, price or phone numbers in this one file.

export const site = {
  brand: 'Pinenpick',
  homestay: 'New Rishap Inn Homestay',
  location: 'Kalimpong District, West Bengal',
  contactPerson: 'Sanju Talukdar',
  price: 1499,
  phone1: '+91 93396 27157',
  phone2: '+91 89816 67186',
  landline: '033 7965 8835',
  whatsapp: '919339627157', // country code + number, no spaces or +
  email: 'pinenpick@gmail.com',
  office: 'Dumdum Junction, Kolkata – 700030',
  // Social links: replace '#' with your page addresses
  facebook: '#',
  instagram: '#',
  youtube: '#',
}

export const features = [
  { icon: '🛏️', title: 'Comfortable Stay', text: 'Clean, cosy rooms with warm bedding.' },
  { icon: '🍲', title: '4-Time Meals', text: 'Breakfast, lunch, evening snacks and dinner.' },
  { icon: '🏔️', title: 'Mountain View', text: 'Clouds, valleys and hills from your balcony.' },
  { icon: '🔥', title: 'Bonfire', text: 'Warm evenings under a sky full of stars.' },
  { icon: '🍗', title: 'BBQ', text: 'Smoky barbecue nights at the homestay.' },
  { icon: '🧭', title: 'Tour Support', text: 'Sightseeing and car booking by our travel desk.' },
]

// Packages shown in the Package section (images live in public/images/package)
export const packages = [
  { name: 'Bachelor Plan', image: '/images/package/bachelor.png' },
  { name: 'Couple Package', image: '/images/package/couple.jpg', link: '/package/couple' },
  { name: 'Private Corporate Package', image: '/images/package/private-corporate.png' },
  { name: 'Family Package', image: '/images/package/family.png' },
  { name: 'Friends Package', image: '/images/package/friends.png' },
  { name: 'Foreign Package', image: '/images/package/foreign.png' },
]

// Trips shown on the Couple Package page (/package/couple)
// price = offer price, mrp = original price (shown crossed out). Higher id = newer.
export const coupleTrips = [
  {
    id: 1,
    name: 'Kalimpong Getaway (CPL) - 2N/3D MAP',
    image: '/images/Kalimpong Sightseeing.png',
    price: 9800,
    mrp: 11500,
  },
  {
    id: 2,
    name: 'Lava & Lolegaon (CPL) - 3N/4D MAP',
    image: '/images/Lava and Lolegaon .png',
    price: 14200,
    mrp: 16800,
  },
  {
    id: 3,
    name: 'Darjeeling & Gangtok (CPL) - 4N/5D MAP',
    image: '/images/Darjeeling & Sikkim.png',
    price: 21500,
    mrp: 25000,
  },
  {
    id: 4,
    name: 'Pinenpick Homestay Stay (CPL) - 2N/3D MAP',
    image: '/images/slide1.png',
    price: 7600,
    mrp: 8500,
  },
]

// theme: 'hills' | 'forest' | 'tea' | 'road' (sets the card's header colours)
export const tours = [
  {
    icon: '🏞️',
    theme: 'hills',
    tag: 'Full Day',
    name: 'Kalimpong Sightseeing',
    image: '/images/Kalimpong Sightseeing.png',
    text: 'The best viewpoints and monasteries of Kalimpong town.',
    places: ['Deolo Hill', 'Durpin Monastery', 'Pine View Nursery'],
  },
  {
    icon: '🌲',
    theme: 'forest',
    tag: 'Nature Trip',
    name: 'Lava & Lolegaon',
    image: '/images/Lava and Lolegaon .png',
    text: 'Misty forest trails and quiet mountain villages.',
    places: ['Canopy Walk', 'Lava Monastery', 'Forest Trails'],
  },
  {
    icon: '🍃',
    theme: 'tea',
    tag: 'Multi Day',
    name: 'Darjeeling & Sikkim',
    image: '/images/Darjeeling & Sikkim.png',
    text: 'Tea gardens, the famous toy train and the city of Gangtok.',
    places: ['Tea Gardens', 'Toy Train', 'Gangtok'],
  },
  {
    icon: '🚖',
    theme: 'road',
    tag: 'On Request',
    name: 'Pickup & Drop',
    image: '/images/Pickup & Drop Service.png',
    text: 'Comfortable car transfers to and from the homestay.',
    places: ['NJP', 'Bagdogra', 'Siliguri'],
  },
]
