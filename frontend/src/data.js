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

// Sections shown at the end of every trip page.
// SAMPLE TEXT: check it against how you really work before going live.
// To give one trip different text, add the same key to that trip,
// e.g. included: ['...', '...'] — the trip's own list replaces this one.
export const tripPolicies = {
  included: [
    'Accommodation on twin / double sharing basis',
    'Daily breakfast and dinner (MAP plan)',
    'Pickup and drop from NJP / Siliguri',
    'All sightseeing by private vehicle as per the itinerary',
    'Driver allowance, fuel, parking and toll charges',
    'Evening bonfire at the homestay (weather permitting)',
  ],
  notIncluded: [
    'Train or air tickets to NJP / Siliguri',
    'Lunch and any meals not mentioned above',
    'Entry fees, camera fees and guide charges at sightseeing spots',
    'Personal expenses such as laundry, phone calls and tips',
    'Travel insurance',
    'Extra costs caused by landslides, roadblocks or weather',
    'Anything not listed under "What\'s Included"',
  ],
  booking: [
    'Choose your trip and click Book Now, or message us on WhatsApp.',
    'We confirm room and car availability for your dates on WhatsApp.',
    'Pay 30% of the package cost as advance to confirm the booking.',
    'Pay the remaining amount at least 7 days before the trip starts.',
    'Payment by UPI, bank transfer or cash at our Kolkata office.',
    'Carry a valid photo ID for every guest (Aadhaar, Voter ID, Passport or Driving Licence).',
  ],
  cancellation: [
    '30 days or more before the trip: 90% of the amount paid is refunded.',
    '15 to 29 days before the trip: 50% of the amount paid is refunded.',
    '7 to 14 days before the trip: 25% of the amount paid is refunded.',
    'Less than 7 days before the trip, or no-show: no refund.',
    'Refunds are sent to the original payment method within 7–10 working days.',
  ],
  terms: [
    'Check-in time is 12:00 PM and check-out time is 10:00 AM.',
    'Rooms and car are subject to availability at the time of booking.',
    'The itinerary may change because of weather, road or local conditions; we will offer the closest alternative.',
    'Sightseeing not covered due to roadblocks or bad weather cannot be refunded.',
    'Guests must look after their own belongings; Pinenpick is not responsible for loss or damage.',
    'Smoking and alcohol are not allowed inside the rooms or vehicle.',
    'Children above 5 years are charged as adults.',
  ],
}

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

// ---------- Trips for each package ----------
// Each package has its own page at /package/<package slug>, and each trip
// gets its own page at /package/<package slug>/<trip slug>
// price = offer price, mrp = original price (shown crossed out). Higher id = newer.
// gallery = photos on the trip page (the first one shows large first)

// Couple Package (/package/couple)
const coupleTrips = [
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
      'Group Size': 'Minimum 2 person required',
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
      'Group Size': 'Minimum 2 person required',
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
      'Group Size': 'Minimum 2 person required',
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
      'Group Size': 'Minimum 2 person required',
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

// Bachelor Plan (/package/bachelor)
const bachelorTrips = [
  {
    id: 1,
    slug: 'kalimpong-budget-trip',
    name: 'Kalimpong Budget Trip (BCH) - 2N/3D MAP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 4500,
    mrp: 5500,
    highlights: {
      Duration: '2 Nights / 3 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Per person, on sharing basis',
      'Advance Booking': '2 weeks in advance / as per room availability',
      Stay: 'New Rishap Inn Homestay (Sharing room)',
    },
    intro: 'A light-on-the-pocket hill break in Kalimpong with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Pickup from NJP / Siliguri and drive up to Kalimpong along the Teesta river. Check in, relax and enjoy an evening bonfire. Overnight stay at the homestay.' },
      { title: 'Day 2: Kalimpong Sightseeing', text: 'After breakfast visit Deolo Hill, Durpin Monastery and the local market. Evening BBQ night with music. Overnight stay at the homestay.' },
      { title: 'Day 3: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 2,
    slug: 'lava-forest-trail',
    name: 'Lava Forest Trail (BCH) - 3N/4D MAP',
    image: roomPhotos[1],
    gallery: roomPhotos,
    price: 6800,
    mrp: 8000,
    highlights: {
      Duration: '3 Nights / 4 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Per person, on sharing basis',
      'Advance Booking': '1 month in advance / as per room availability',
      Stay: 'Homestay (Sharing room)',
    },
    intro: 'Forest walks, misty villages and bonfire nights — a 3N/4D bachelor trip with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Pickup from NJP / Siliguri and drive to Kalimpong. Check in and enjoy a bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Lava Excursion', text: 'Drive to Lava through pine forests. Visit Lava Monastery and walk the forest trails. Overnight stay at Lava.' },
      { title: 'Day 3: Lolegaon Canopy Walk', text: 'Early morning drive to Lolegaon for the canopy walk and Kanchenjunga views. Return to Kalimpong for a BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 3,
    slug: 'darjeeling-kalimpong',
    name: 'Darjeeling & Kalimpong (BCH) - 4N/5D MAP',
    image: roomPhotos[2],
    gallery: roomPhotos,
    price: 9500,
    mrp: 11200,
    highlights: {
      Duration: '4 Nights / 5 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Per person, on sharing basis',
      'Advance Booking': '1 month in advance / as per seat availability',
      Hotel: 'Budget category',
    },
    intro: 'Two hill towns in one trip — Darjeeling and Kalimpong with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Darjeeling', text: 'Pickup from NJP / Siliguri and drive to Darjeeling. Evening free on the Mall Road. Overnight stay in Darjeeling.' },
      { title: 'Day 2: Darjeeling Sightseeing', text: 'Early morning Tiger Hill sunrise, then Batasia Loop and a tea garden visit. Overnight stay in Darjeeling.' },
      { title: 'Day 3: Darjeeling to Kalimpong', text: 'After breakfast drive to Kalimpong. Evening bonfire at the homestay. Overnight stay at the homestay.' },
      { title: 'Day 4: Kalimpong Sightseeing', text: 'Visit Deolo Hill, Durpin Monastery and Pine View Nursery. BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 5: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
]

// Private Corporate Package (/package/private-corporate)
const corporateTrips = [
  {
    id: 1,
    slug: 'team-offsite-kalimpong',
    name: 'Team Offsite at Kalimpong (CORP) - 2N/3D MAP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 6200,
    mrp: 7200,
    highlights: {
      Duration: '2 Nights / 3 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 10 pax required (price per person)',
      'Advance Booking': '1 month in advance / as per room availability',
      Stay: 'New Rishap Inn Homestay (Private booking)',
    },
    intro: 'Take your team away from the desk — a private 2N/3D offsite in the hills with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival & Welcome', text: 'Group pickup from NJP / Siliguri and drive to Kalimpong. Check in, welcome snacks and an evening bonfire for the whole team. Overnight stay at the homestay.' },
      { title: 'Day 2: Team Day', text: 'Morning team activities at the homestay, then afternoon sightseeing at Deolo Hill and Durpin Monastery. Evening BBQ dinner. Overnight stay at the homestay.' },
      { title: 'Day 3: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
  {
    id: 2,
    slug: 'lava-lolegaon-retreat',
    name: 'Lava & Lolegaon Retreat (CORP) - 3N/4D MAP',
    image: roomPhotos[1],
    gallery: roomPhotos,
    price: 9800,
    mrp: 11500,
    highlights: {
      Duration: '3 Nights / 4 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 10 pax required (price per person)',
      'Advance Booking': '1 month in advance / as per room availability',
      Transport: 'Private vehicles for the full group',
    },
    intro: 'A private forest retreat for your company in Lava & Lolegaon with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Group pickup from NJP / Siliguri and drive to Kalimpong. Check in and bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Lava Excursion', text: 'Drive to Lava through pine forests. Visit Lava Monastery and walk the forest trails together. Overnight stay at Lava.' },
      { title: 'Day 3: Lolegaon Canopy Walk', text: 'Morning canopy walk at Lolegaon with Kanchenjunga views. Return to Kalimpong for a team BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
]

// Family Package (/package/family)
const familyTrips = [
  {
    id: 1,
    slug: 'kalimpong-family-holiday',
    name: 'Kalimpong Family Holiday (FAM) - 2N/3D MAP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 5200,
    mrp: 6000,
    highlights: {
      Duration: '2 Nights / 3 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 3 pax required (price per person)',
      'Advance Booking': '1 month in advance / as per room availability',
      Stay: 'New Rishap Inn Homestay (Family room)',
    },
    intro: 'Easy, relaxed sightseeing for the whole family in Kalimpong with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Pickup from NJP / Siliguri and drive up to Kalimpong along the Teesta river. Check in, home-cooked lunch and a bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Kalimpong Sightseeing', text: 'After breakfast visit Deolo Hill, Durpin Monastery and Pine View Nursery. Return for evening snacks. Overnight stay at the homestay.' },
      { title: 'Day 3: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 2,
    slug: 'darjeeling-gangtok-family',
    name: 'Darjeeling & Gangtok Family Tour (FAM) - 5N/6D MAP',
    image: roomPhotos[2],
    gallery: roomPhotos,
    price: 13500,
    mrp: 15800,
    highlights: {
      Duration: '5 Nights / 6 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 3 pax required (price per person)',
      'Advance Booking': '2 months in advance / as per seat availability',
      Hotel: 'Standard category (Family room)',
    },
    intro: 'Tea gardens, the toy train, Gangtok and our Kalimpong homestay — a 5N/6D family tour with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Darjeeling', text: 'Pickup from NJP / Siliguri and drive to Darjeeling. Evening free on the Mall Road. Overnight stay in Darjeeling.' },
      { title: 'Day 2: Darjeeling Sightseeing', text: 'Tiger Hill sunrise, Batasia Loop, the zoo and a tea garden visit. Toy train ride at own cost. Overnight stay in Darjeeling.' },
      { title: 'Day 3: Darjeeling to Gangtok', text: 'After breakfast drive to Gangtok. Evening free at MG Marg. Overnight stay in Gangtok.' },
      { title: 'Day 4: Gangtok Sightseeing', text: 'Visit Rumtek Monastery, Banjhakri Falls and the ropeway (at own cost). Overnight stay in Gangtok.' },
      { title: 'Day 5: Gangtok to Kalimpong', text: 'Drive to Kalimpong and check in at the homestay. Family bonfire and BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 6: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 3,
    slug: 'family-homestay-stay',
    name: 'Family Homestay Stay (FAM) - 2N/3D MAP',
    image: roomPhotos[3],
    gallery: roomPhotos,
    price: 3900,
    mrp: 4500,
    highlights: {
      Duration: '2 Nights / 3 Days',
      'Starting & Ending Point': 'Kalimpong',
      'Group Size': 'Minimum 3 pax required (price per person)',
      'Advance Booking': 'As per room availability',
      Stay: 'New Rishap Inn Homestay (Family room)',
    },
    intro: 'Slow, quiet days together at our homestay in the hills!',
    days: [
      { title: 'Day 1: Check-in', text: 'Check in at the homestay, home-cooked lunch and an evening bonfire.' },
      { title: 'Day 2: Free Day', text: 'Relax with mountain views, take a short nature walk nearby, and end the day with a BBQ night.' },
      { title: 'Day 3: Check-out', text: 'After breakfast check out.' },
    ],
  },
]

// Friends Package (/package/friends)
const friendsTrips = [
  {
    id: 1,
    slug: 'bonfire-bbq-weekend',
    name: 'Bonfire & BBQ Weekend (FRN) - 2N/3D MAP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 4800,
    mrp: 5600,
    highlights: {
      Duration: '2 Nights / 3 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 4 pax required (price per person)',
      'Advance Booking': '2 weeks in advance / as per room availability',
      Stay: 'New Rishap Inn Homestay (Sharing room)',
    },
    intro: 'Grab your gang for a weekend of bonfires, BBQ and mountain views with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Pickup from NJP / Siliguri and drive to Kalimpong. Check in and kick off with a bonfire night. Overnight stay at the homestay.' },
      { title: 'Day 2: Sightseeing & BBQ', text: 'After breakfast visit Deolo Hill and Durpin Monastery. Back in the evening for a BBQ night under the stars. Overnight stay at the homestay.' },
      { title: 'Day 3: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 2,
    slug: 'friends-lava-lolegaon',
    name: 'Lava & Lolegaon Escape (FRN) - 3N/4D MAP',
    image: roomPhotos[1],
    gallery: roomPhotos,
    price: 7200,
    mrp: 8400,
    highlights: {
      Duration: '3 Nights / 4 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 4 pax required (price per person)',
      'Advance Booking': '1 month in advance / as per room availability',
      Stay: 'Homestay (Sharing room)',
    },
    intro: 'Forest trails, canopy walks and late-night bonfires — a 3N/4D friends trip with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Pickup from NJP / Siliguri and drive to Kalimpong. Check in and bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Lava Excursion', text: 'Drive to Lava through pine forests. Visit Lava Monastery and walk the forest trails. Overnight stay at Lava.' },
      { title: 'Day 3: Lolegaon Canopy Walk', text: 'Early morning canopy walk at Lolegaon with Kanchenjunga views. Return to Kalimpong for a BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
  {
    id: 3,
    slug: 'friends-darjeeling-gangtok',
    name: 'Darjeeling & Gangtok Road Trip (FRN) - 4N/5D MAP',
    image: roomPhotos[2],
    gallery: roomPhotos,
    price: 10500,
    mrp: 12400,
    highlights: {
      Duration: '4 Nights / 5 Days',
      'Starting & Ending Point': 'NJP / Siliguri',
      'Group Size': 'Minimum 4 pax required (price per person)',
      'Advance Booking': '1 month in advance / as per seat availability',
      Hotel: 'Standard category',
    },
    intro: 'Hit the hill roads together — Darjeeling and Gangtok with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Darjeeling', text: 'Pickup from NJP / Siliguri and drive to Darjeeling. Evening free on the Mall Road. Overnight stay in Darjeeling.' },
      { title: 'Day 2: Darjeeling Sightseeing', text: 'Tiger Hill sunrise, Batasia Loop and a tea garden visit. Overnight stay in Darjeeling.' },
      { title: 'Day 3: Darjeeling to Gangtok', text: 'After breakfast drive to Gangtok. Evening out at MG Marg. Overnight stay in Gangtok.' },
      { title: 'Day 4: Gangtok Sightseeing', text: 'Visit Rumtek Monastery, Banjhakri Falls and the ropeway (at own cost). Overnight stay in Gangtok.' },
      { title: 'Day 5: Departure', text: 'After breakfast check out and drive back to NJP / Siliguri.' },
    ],
  },
]

// Foreign Package (/package/foreign) — for guests visiting from outside India
const foreignTrips = [
  {
    id: 1,
    slug: 'himalayan-homestay-experience',
    name: 'Himalayan Homestay Experience (FGN) - 3N/4D AP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 18500,
    mrp: 21000,
    highlights: {
      Duration: '3 Nights / 4 Days',
      'Starting & Ending Point': 'Bagdogra Airport (IXB) / NJP',
      'Group Size': 'Minimum 2 pax required (price per person)',
      'Advance Booking': '1 month in advance / as per room availability',
      Documents: 'Passport and valid Indian visa',
      Stay: 'New Rishap Inn Homestay (Mountain-view room)',
    },
    intro: 'Live like a local in the Himalayan hills of Kalimpong with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival', text: 'Pickup from Bagdogra Airport / NJP and scenic drive along the Teesta river to Kalimpong. Welcome tea and bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Kalimpong Culture Day', text: 'Visit Durpin Monastery, Deolo Hill and the local haat (market). Home-cooked local dinner. Overnight stay at the homestay.' },
      { title: 'Day 3: Nature & Villages', text: 'Visit Pine View Nursery and a nearby village walk with our local guide. Evening BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and drive to Bagdogra Airport / NJP.' },
    ],
  },
  {
    id: 2,
    slug: 'darjeeling-sikkim-explorer',
    name: 'Darjeeling, Sikkim & Kalimpong Explorer (FGN) - 6N/7D AP',
    image: roomPhotos[2],
    gallery: roomPhotos,
    price: 32000,
    mrp: 36500,
    highlights: {
      Duration: '6 Nights / 7 Days',
      'Starting & Ending Point': 'Bagdogra Airport (IXB) / NJP',
      'Group Size': 'Minimum 2 pax required (price per person)',
      'Advance Booking': '2 months in advance / as per seat availability',
      Documents: 'Passport and valid Indian visa (Sikkim entry permit help by our travel desk)',
      Hotel: 'Standard category',
    },
    intro: 'The best of the Eastern Himalayas — Darjeeling, Gangtok and Kalimpong in one 6N/7D trip with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Darjeeling', text: 'Pickup from Bagdogra Airport / NJP and drive to Darjeeling. Evening walk on the Mall Road. Overnight stay in Darjeeling.' },
      { title: 'Day 2: Darjeeling Sightseeing', text: 'Tiger Hill sunrise, Batasia Loop, Himalayan Mountaineering Institute and a tea estate tour with tasting. Overnight stay in Darjeeling.' },
      { title: 'Day 3: Darjeeling to Gangtok', text: 'After breakfast drive to Gangtok. Evening free at MG Marg. Overnight stay in Gangtok.' },
      { title: 'Day 4: Gangtok Sightseeing', text: 'Visit Rumtek Monastery, Enchey Monastery and Banjhakri Falls. Overnight stay in Gangtok.' },
      { title: 'Day 5: Gangtok to Kalimpong', text: 'Drive to Kalimpong and check in at the homestay. Bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 6: Kalimpong Sightseeing', text: 'Visit Deolo Hill, Durpin Monastery and Pine View Nursery. Farewell BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 7: Departure', text: 'After breakfast check out and drive to Bagdogra Airport / NJP.' },
    ],
  },
]

// ---------- Monthly Family Group Tours ----------
// Fixed-date group tours, price per person. SAMPLE TEXT: set real dates and
// prices before going live. Gallery = room photos + washroom photo.
const groupHighlights = (duration, extra) => ({
  Duration: duration,
  'Starting & Ending Point': 'NJP / Siliguri',
  'Group Size': 'Fixed family group tour, minimum 8 pax (price per person)',
  'Advance Booking': '1 month in advance / as per seat availability',
  ...extra,
})

// September Family Group Tour (/package/september-family-group-tour)
const septemberTrips = [
  {
    id: 1,
    slug: 'kalimpong-lava-green-hills',
    name: 'Kalimpong & Lava Green Hills (SEP) - 3N/4D MAP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 8900,
    mrp: 10500,
    highlights: groupHighlights('3 Nights / 4 Days', {
      'Tour Dates': 'Fixed group departures in September',
      Stay: 'New Rishap Inn Homestay (Family room)',
    }),
    intro: 'See the hills at their greenest after the rains — a September family group tour with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Group pickup from NJP / Siliguri and drive up to Kalimpong along the Teesta river. Check in, home-cooked lunch and a welcome evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Kalimpong Sightseeing', text: 'After breakfast visit Deolo Hill, Durpin Monastery and Pine View Nursery. Evening snacks and a family get-together. Overnight stay at the homestay.' },
      { title: 'Day 3: Lava Excursion', text: 'Day trip to Lava through misty pine forests. Visit Lava Monastery and walk the forest trails. Return for dinner. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
]

// October Family Group Tour (/package/october-family-group-tour)
const octoberTrips = [
  {
    id: 1,
    slug: 'puja-special-darjeeling-kalimpong',
    name: 'Puja Special Darjeeling & Kalimpong (OCT) - 4N/5D MAP',
    image: roomPhotos[1],
    gallery: roomPhotos,
    price: 12500,
    mrp: 14800,
    highlights: groupHighlights('4 Nights / 5 Days', {
      'Tour Dates': 'Fixed group departures in the Puja holidays',
      Hotel: 'Standard category + New Rishap Inn Homestay (Family room)',
    }),
    intro: 'Spend the Puja holidays in the hills — Darjeeling and Kalimpong with the whole family and Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Darjeeling', text: 'Group pickup from NJP / Siliguri and drive to Darjeeling. Evening free on the Mall Road. Overnight stay in Darjeeling.' },
      { title: 'Day 2: Darjeeling Sightseeing', text: 'Tiger Hill sunrise, Batasia Loop, the zoo and a tea garden visit. Toy train ride at own cost. Overnight stay in Darjeeling.' },
      { title: 'Day 3: Darjeeling to Kalimpong', text: 'After breakfast drive to Kalimpong and check in at the homestay. Evening bonfire. Overnight stay at the homestay.' },
      { title: 'Day 4: Kalimpong Sightseeing', text: 'Visit Deolo Hill, Durpin Monastery and Pine View Nursery. Family BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 5: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
]

// November Family Group Tour (/package/november-family-group-tour)
const novemberTrips = [
  {
    id: 1,
    slug: 'kanchenjunga-view-lolegaon',
    name: 'Kanchenjunga View Kalimpong & Lolegaon (NOV) - 3N/4D MAP',
    image: roomPhotos[2],
    gallery: roomPhotos,
    price: 9500,
    mrp: 11200,
    highlights: groupHighlights('3 Nights / 4 Days', {
      'Tour Dates': 'Fixed group departures in November',
      Stay: 'New Rishap Inn Homestay (Mountain-view family room)',
    }),
    intro: 'Clear November skies and wide Kanchenjunga views — a family group tour with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Group pickup from NJP / Siliguri and drive to Kalimpong. Check in and enjoy a bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 2: Kalimpong Sightseeing', text: 'After breakfast visit Deolo Hill, Durpin Monastery and the local market. Overnight stay at the homestay.' },
      { title: 'Day 3: Lolegaon Canopy Walk', text: 'Early morning drive to Lolegaon for the canopy walk and Kanchenjunga sunrise views. Back for a family BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
]

// December Family Group Tour (/package/december-family-group-tour)
const decemberTrips = [
  {
    id: 1,
    slug: 'winter-holiday-darjeeling-kalimpong',
    name: 'Christmas & New Year Darjeeling & Kalimpong (DEC) - 4N/5D MAP',
    image: roomPhotos[3],
    gallery: roomPhotos,
    price: 13900,
    mrp: 16500,
    highlights: groupHighlights('4 Nights / 5 Days', {
      'Tour Dates': 'Fixed group departures for Christmas and New Year',
      Hotel: 'Standard category + New Rishap Inn Homestay (Family room)',
      'Carry Along': 'Heavy woollens — nights are cold in December',
    }),
    intro: 'Celebrate Christmas and New Year in the hills with bonfires and mountain views — with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Darjeeling', text: 'Group pickup from NJP / Siliguri and drive to Darjeeling. Evening on the festive Mall Road. Overnight stay in Darjeeling.' },
      { title: 'Day 2: Darjeeling Sightseeing', text: 'Tiger Hill sunrise, Batasia Loop and a tea garden visit. Overnight stay in Darjeeling.' },
      { title: 'Day 3: Darjeeling to Kalimpong', text: 'After breakfast drive to Kalimpong and check in at the homestay. Evening bonfire. Overnight stay at the homestay.' },
      { title: 'Day 4: Kalimpong Sightseeing', text: 'Visit Deolo Hill and Durpin Monastery. Festive family BBQ and bonfire night. Overnight stay at the homestay.' },
      { title: 'Day 5: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
]

// January Family Group Tour (/package/january-family-group-tour)
const januaryTrips = [
  {
    id: 1,
    slug: 'snow-gangtok-kalimpong',
    name: 'Snow Trip Gangtok & Kalimpong (JAN) - 5N/6D MAP',
    image: roomPhotos[0],
    gallery: roomPhotos,
    price: 15500,
    mrp: 18200,
    highlights: groupHighlights('5 Nights / 6 Days', {
      'Tour Dates': 'Fixed group departures in January',
      Hotel: 'Standard category + New Rishap Inn Homestay (Family room)',
      Documents: 'Photo ID for every guest (needed for Tsomgo Lake permit)',
    }),
    intro: 'Chase the snow at Tsomgo Lake and warm up at our Kalimpong homestay — a January family group tour with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Gangtok', text: 'Group pickup from NJP / Siliguri and drive to Gangtok. Evening free at MG Marg. Overnight stay in Gangtok.' },
      { title: 'Day 2: Tsomgo Lake & Baba Mandir', text: 'Full-day trip to the snow at Tsomgo Lake and Baba Mandir (subject to permit and road conditions). Overnight stay in Gangtok.' },
      { title: 'Day 3: Gangtok Sightseeing', text: 'Visit Rumtek Monastery, Banjhakri Falls and the ropeway (at own cost). Overnight stay in Gangtok.' },
      { title: 'Day 4: Gangtok to Kalimpong', text: 'Drive to Kalimpong and check in at the homestay. Bonfire evening. Overnight stay at the homestay.' },
      { title: 'Day 5: Kalimpong Sightseeing', text: 'Visit Deolo Hill, Durpin Monastery and Pine View Nursery. Family BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 6: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
]

// February Family Group Tour (/package/february-family-group-tour)
const februaryTrips = [
  {
    id: 1,
    slug: 'late-winter-kalimpong-lava',
    name: 'Late Winter Kalimpong & Lava (FEB) - 3N/4D MAP',
    image: roomPhotos[1],
    gallery: roomPhotos,
    price: 8700,
    mrp: 10200,
    highlights: groupHighlights('3 Nights / 4 Days', {
      'Tour Dates': 'Fixed group departures in February',
      Stay: 'New Rishap Inn Homestay (Family room)',
      'Carry Along': 'Warm clothes — mornings and nights are chilly',
    }),
    intro: 'Crisp mountain air, clear views and cosy bonfire nights — a February family group tour with Pinenpick!',
    days: [
      { title: 'Day 1: Arrival in Kalimpong', text: 'Group pickup from NJP / Siliguri and drive up to Kalimpong. Check in, home-cooked lunch and an evening bonfire. Overnight stay at the homestay.' },
      { title: 'Day 2: Kalimpong Sightseeing', text: 'After breakfast visit Deolo Hill, Durpin Monastery and Pine View Nursery. Overnight stay at the homestay.' },
      { title: 'Day 3: Lava Excursion', text: 'Day trip to Lava through pine forests — visit Lava Monastery and the forest trails. Back for a family BBQ night. Overnight stay at the homestay.' },
      { title: 'Day 4: Departure', text: 'After breakfast check out and group drop to NJP / Siliguri.' },
    ],
  },
]

// Packages shown in the Package section (images live in public/images/package)
// slug = the page address: /package/<slug>
export const packages = [
  { slug: 'bachelor', name: 'Bachelor Plan', image: '/images/package/bachelor.png', trips: bachelorTrips },
  { slug: 'couple', name: 'Couple Package', image: '/images/package/couple.jpg', trips: coupleTrips },
  { slug: 'private-corporate', name: 'Private Corporate Package', image: '/images/package/private-corporate.png', trips: corporateTrips },
  { slug: 'family', name: 'Family Package', image: '/images/package/family.png', trips: familyTrips },
  { slug: 'friends', name: 'Friends Package', image: '/images/package/friends.png', trips: friendsTrips },
  { slug: 'foreign', name: 'Foreign Package', image: '/images/package/foreign.png', trips: foreignTrips },
  // Monthly family group tours — add each month's trips to its "trips" list
  { slug: 'september-family-group-tour', name: 'September Family Group Tour', image: '/images/package/september.png', trips: septemberTrips },
  { slug: 'october-family-group-tour', name: 'October Family Group Tour', image: '/images/package/october.png', trips: octoberTrips },
  { slug: 'november-family-group-tour', name: 'November Family Group Tour', image: '/images/package/november.png', trips: novemberTrips },
  { slug: 'december-family-group-tour', name: 'December Family Group Tour', image: '/images/package/december.png', trips: decemberTrips },
  { slug: 'january-family-group-tour', name: 'January Family Group Tour', image: '/images/package/january.png', trips: januaryTrips },
  { slug: 'february-family-group-tour', name: 'February Family Group Tour', image: '/images/package/february.png', trips: februaryTrips },
]

export const findPackage = (slug) => packages.find((p) => p.slug === slug)

// theme: 'hills' | 'forest' | 'tea' | 'road' (sets the card's header colours)
export const tours = [
  {
    icon: '🏞️',
    theme: 'hills',
    tag: 'Full Day',
    name: 'Kalimpong Sightseeing',
    page: '/tours/kalimpong-sightseeing', // tours without a page open WhatsApp
    image: '/images/Kalimpong Sightseeing.png',
    text: 'The best viewpoints and monasteries of Kalimpong town.',
    places: ['Deolo Hill', 'Durpin Monastery', 'Pine View Nursery'],
  },
  {
    icon: '🌲',
    theme: 'forest',
    tag: 'Nature Trip',
    name: 'Lava & Lolegaon',
    page: '/tours/lava-lolegaon',
    image: '/images/Lava and Lolegaon .png',
    text: 'Misty forest trails and quiet mountain villages.',
    places: ['Canopy Walk', 'Lava Monastery', 'Forest Trails'],
  },
  {
    icon: '🍃',
    theme: 'tea',
    tag: 'Multi Day',
    name: 'Darjeeling & Sikkim',
    page: '/tours/darjeeling-sikkim',
    image: '/images/Darjeeling & Sikkim.png',
    text: 'Tea gardens, the famous toy train and the city of Gangtok.',
    places: ['Tea Gardens', 'Toy Train', 'Gangtok'],
  },
  {
    icon: '🚖',
    theme: 'road',
    tag: 'On Request',
    name: 'Pickup & Drop',
    page: '/tours/pickup-drop',
    image: '/images/Pickup & Drop Service.png',
    text: 'Comfortable car transfers to and from the homestay.',
    places: ['NJP', 'Bagdogra', 'Siliguri'],
  },
]
