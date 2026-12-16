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

// Checkout page settings (/checkout)
export const checkout = {
  taxRate: 0.05, // 5% tax added to the bill — set to 0 to hide the tax line
  maxSeats: 10, // most seats one order can book
  // Coupon codes: CODE: { label, off } where off is a % (e.g. 10) of the item total
  // Example: WELCOME10: { label: '10% off your first trip', off: 10 },
  coupons: {},
}

export const indianStates = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh',
  'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry',
  'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal',
]

// Room photos shown in each trip's photo gallery (files in public/images/package/images)
// The first photo shows large first. To give one trip different photos, replace
// "gallery: roomPhotos" on that trip with its own list.
const roomPhotos = [
  '/images/package/images/images(3).jpg',
  '/images/package/images/images.jpg',
  '/images/package/images/images (2).jpg',
  '/images/package/images/images(1).jpg',
  '/images/package/images/washroom.jpg',
]

// Trips shown on the Couple Package page (/package/couple)
// Each trip also gets its own page at /package/couple/<slug>
// price = offer price, mrp = original price (shown crossed out). Higher id = newer.
// gallery = photos on the trip page (the first one shows large first)
export const coupleTrips = [
  {
    id: 1,
    slug: 'kalimpong-getaway',
    name: 'Kalimpong Getaway (CPL) - 2N/3D MAP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 9800,
    mrp: 11500,
    highlights: {
      Duration: '2 Nights / 3 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 2 pax required',
      'Advance Booking': '1 month in advance / as per room availability',
      Stay: 'New Rishap Inn Homestay (Mountain-view room)',
    },
    intro: 'Explore the quiet hills of Kalimpong with Pinenpick for a 2N/3D couple trip!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Pickup from NJP / Siliguri and drive up to Kalimpong along the Teesta river. Check in at the homestay, relax and enjoy an evening bonfire. Overnight stay at the homestay.' },
      { title: 'Day 2: Kalimpong Sightseeing', text: 'After breakfast visit Deolo Hill, Durpin Monastery and Pine View Nursery. Return for evening snacks and a BBQ night under the stars. Overnight stay at the homestay.' },
      { title: 'Day 3: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri for your onward journey.' },
    ],
  },
  {
    id: 2,
    slug: 'lava-lolegaon',
    name: 'Lava & Lolegaon (CPL) - 3N/4D MAP',
    image: roomPhotos[1],
    gallery: roomPhotos,
    price: 14200,
    mrp: 16800,
    highlights: {
      Duration: '3 Nights / 4 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 2 pax required',
      'Advance Booking': '1 month in advance / as per room availability',
      Stay: 'Homestay (Standard room)',
    },
    intro: 'Walk through misty forests and quiet villages in Lava & Lolegaon with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Pickup from NJP / Siliguri and drive to Kalimpong. Check in, relax and enjoy a bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Lava Excursion', text: 'Drive to Lava through pine forests. Visit Lava Monastery and walk the forest trails. Overnight stay at Lava.' },
      { title: 'Day 3: Lolegaon Canopy Walk', text: 'Early morning drive to Lolegaon for the canopy walk and views of the Kanchenjunga range. Return to Kalimpong in the evening. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 3,
    slug: 'darjeeling-gangtok',
    name: 'Darjeeling & Gangtok (CPL) - 4N/5D MAP',
    image: roomPhotos[2],
    gallery: roomPhotos,
    price: 21500,
    mrp: 25000,
    highlights: {
      Duration: '4 Nights / 5 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 2 pax required',
      'Advance Booking': '2 months in advance / as per seat availability',
      Hotel: 'Standard category',
    },
    intro: 'Tea gardens, the toy train and the city of Gangtok — a 4N/5D couple trip with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Darjeeling', text: 'Pickup from NJP / Siliguri and drive to Darjeeling. Evening free on the Mall Road. Overnight stay in Darjeeling.' },
      { title: 'Day 2: Darjeeling Sightseeing', text: 'Early morning Tiger Hill sunrise, then Batasia Loop, a tea garden visit and a toy train ride (at own cost). Overnight stay in Darjeeling.' },
      { title: 'Day 3: Darjeeling to Gangtok', text: 'After breakfast drive to Gangtok. Evening free at MG Marg. Overnight stay in Gangtok.' },
      { title: 'Day 4: Gangtok Sightseeing', text: 'Visit Rumtek Monastery, Banjhakri Falls and the ropeway (at own cost). Overnight stay in Gangtok.' },
      { title: 'Day 5: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 4,
    slug: 'homestay-stay',
    name: 'Pinenpick Homestay Stay (CPL) - 2N/3D MAP',
    image: roomPhotos[3],
    gallery: roomPhotos,
    price: 7600,
    mrp: 8500,
    highlights: {
      Duration: '2 Nights / 3 Days',
      'Starting & Ending Point': 'Kalimpong',
      'Group Size': 'Minimum 2 pax required',
      'Advance Booking': 'As per room availability',
      Stay: 'New Rishap Inn Homestay',
    },
    intro: 'Slow down for a few days at our homestay in the hills!',
    days: [
      { title: 'Day 1: Check-in', text: 'Check in at the homestay, enjoy home-cooked lunch and an evening bonfire.' },
      { title: 'Day 2: Free Day', text: 'Relax with mountain views, take a nature walk nearby, and end the day with a BBQ night.' },
      { title: 'Day 3: Check-out', text: 'After breakfast check out.' },
    ],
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
