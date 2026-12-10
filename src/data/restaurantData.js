export const BRAND_INFO = {
  name: 'RANGREZZA',
  edition: '3.0',
  fullName: 'Rangrezza 3.0 Restaurant & Banquet Hall',
  tagline: 'Redefining Dining in Gorakhpur',
  established: '2018',
  city: 'Gorakhpur',
  phone: '+91 63947 52711',
  email: 'rangrezzagkp@gmail.com',
  instagram: 'https://www.instagram.com/rangrezza3.0/',
  mapsUrl: 'https://maps.app.goo.gl/rW76QPRuxgvtcBF6A',
  hours: {
    dining: '11:30 AM – 11:30 PM',
    rooftop: '05:00 PM – 12:00 AM',
  },
  banquetCapacity: {
    // Owner confirmation needed: existing copy conflicted between "300+" and "500" guests.
    confirmedMaxGuests: null,
    displayLabel: 'Custom Seating Layouts',
  },
  locations: [
    {
      title: 'Rangrezza 3.0 Restaurant & Banquet Hall',
      area: 'Medical College Road',
      address: '2nd Floor, Arbit 30, Medical College Road, Gorakhpur, UP 273004',
      mapsUrl: 'https://maps.app.goo.gl/rW76QPRuxgvtcBF6A',
    },
    {
      title: 'Rangrezza Heritage & Banquet',
      area: 'Civil Lines',
      address: 'Above Tata Westside, Civil Lines, Gorakhpur, Uttar Pradesh 273001',
      mapsUrl: 'https://maps.google.com/?q=Above+Tata+Westside+Civil+Lines+Gorakhpur+273001',
    },
    {
      title: 'Neurons RestroBar Rangrezza',
      area: 'Park Road',
      address: 'At Arbit 2, Park Road, Gorakhpur',
      mapsUrl: 'https://maps.google.com/?q=Arbit+2+Park+Road+Gorakhpur',
    },
  ],
};

export const NEURONS_INFO = {
  name: 'Neurons RestroBar Rangrezza',
  handle: '@neuronsrestrobar',
  posts: '744',
  followers: '107K',
  following: '7',
  tagline: 'Adding elements to Gorakhpur Restrobar Life!',
  subTagline: 'Flavoursome foods & drinks!',
  address: 'At Arbit 2, Park Road, Gorakhpur',
  phone: '6394752711',
  instagram: 'https://www.instagram.com/neuronsrestrobar/',
};

export const SIGNATURE_DISHES = [
  {
    id: 'rangrezza-biryani',
    name: 'Rangrezza Special Dum Biryani',
    category: 'Biryani',
    price: '₹495',
    tag: 'Copper Handi',
    description:
      'Aged long-grain basmati layered with saffron-steeped succulent chicken, caramelized shallots, and aromatic whole spices, slow-sealed in a hammered copper handi.',
    image: '/images/dish-biryani.jpg',
  },
  {
    id: 'tandoori-sholay',
    name: 'Tandoori Paneer ke Sholay',
    category: 'Tandoor',
    price: '₹425',
    tag: 'Charcoal Smoke',
    description:
      'Artisanal cottage cheese stuffed with aged cheddar and fresh herbs, kissed by live charcoal and served alongside vibrant emerald mint emulsion.',
    image: '/images/dish-tandoor.jpg',
  },
  {
    id: 'artisanal-makhani',
    name: 'Velvet Murgh Makhani',
    category: 'Mains',
    price: '₹540',
    tag: 'House Classic',
    description:
      'Char-grilled tandoori chicken folded into a velvety heirloom tomato and cultured butter reduction, finished with toasted kasuri methi and blistered garlic naan.',
    image: '/images/dish-butter-chicken.jpg',
  },
  {
    id: 'kesari-jalebi',
    name: 'Kesari Jalebi & Saffron Rabri',
    category: 'Desserts',
    price: '₹295',
    tag: 'Royal Sweet',
    description:
      'Crisp, golden saffron-infused spirals served warm over slow-thickened cardamom rabri, crushed pistachios, and fragrant Damascus rose petals.',
    image: '/images/dish-jalebi.jpg',
  },
  {
    id: 'rara-murgh',
    name: 'Chef Rara Murgh',
    category: 'Mains',
    price: '₹620',
    tag: '24-Hr Braise',
    description:
      'Slow-braised bone-in chicken simmered in a rich spiced reduction with saffron oil droplets and paired with blistered nigella-seed kulcha.',
    image: '/images/chef-special.jpg',
  },
  {
    id: 'botanical-elixirs',
    name: 'Smoked Saffron & Botanical Elixirs',
    category: 'Elixirs',
    price: '₹265',
    tag: 'Craft Mocktails',
    description:
      'Signature crystal-coupe elixirs infused with Kashmiri saffron, dehydrated blood orange, rosemary, and sparkling citrus botanicals.',
    image: '/images/experience-cocktail.jpg',
    // Optional owner-verified fields: dietary: 'Veg', allergens: []
  },
];

export const MARQUEE_DISHES = [
  { id: 'm-pizza', name: 'Tandoori Paneer Pizza', price: '₹395', image: '/images/rangrezza-pizza-real.jpg' },
  { id: 'm-rolls', name: 'Artisanal Kathi Rolls', price: '₹245', image: '/images/rangrezza-rolls-real.jpg' },
  { id: 'm-soups', name: 'Peking & Thukpa Soups', price: '₹215', image: '/images/rangrezza-soups-real.jpg' },
  { id: 'm-tandoor', name: 'Charcoal Tandoor Kebabs', price: '₹410', image: '/images/rangrezza-tandoor-real.jpg' },
  { id: 'm-kebab', name: 'Chicken Khurchan Masala', price: '₹485', image: '/images/rangrezza-kebab-real.jpg' },
  { id: 'm-crispy', name: 'Crispy Honey Chilly', price: '₹290', image: '/images/rangrezza-crispy-real.jpg' },
];

export const MENU_PDF_URL =
  'https://www.rangrezza.com/auth/upload/menu-pdf/55e50443-788b-4321-be69-350affbcca2d.pdf';

export const CELEBRATIONS = [
  "Father's Day Special",
  "Mother's Day Brunch",
  '31st December (New Year Gala)',
];

export const FULL_MENU_CATEGORIES = [
  {
    group: 'Drinks & Shakes',
    title: 'Mocktails',
    image: '/images/gal-mocktails.jpg',
    items: [
      { name: 'Blue Heaven · Virgin Mojito · Pina Colada' },
      { name: 'Fruit Punch · Blue Hawaiian' },
      { name: 'Watermelon Fizz · Litchi Blitzer' },
    ],
  },
  {
    group: 'Drinks & Shakes',
    title: 'Shakes & Beverages',
    image: '/images/experience-cocktail.jpg',
    items: [
      { name: 'Chocolate Freak · Kitkat Candy · Dark Fantasy · Oreo Shake' },
      { name: 'Strawberry · Mango · Pineapple Milkshake' },
      { name: 'Masala Chai · Lemon Iced Tea · Fresh Lime Soda · Mishrambhu' },
      { name: 'Cappuccino · Espresso · Cold Coffee · Masala Chaach · Soft Drinks' },
    ],
  },
  {
    group: 'Quick Bites & World',
    title: 'Soups, Salads & Raita',
    image: '/images/rangrezza-soups-real.jpg',
    items: [
      { name: 'Manchow · Hot & Sour · Peking · Sweet Corn · Cream of Tomato' },
      { name: 'Wonton Soup · Thukpa · Talumein Soup' },
      { name: 'Green · Greek · Caesar · Onion Salad · Roasted & Masala Papad' },
      { name: 'Mix Veg · Cucumber · Pineapple · Boondi Raita' },
    ],
  },
  {
    group: 'Quick Bites & World',
    title: 'Sandwiches, Fries, Burgers & Rolls',
    image: '/images/gal-sandwiches.jpg',
    items: [
      { name: 'Veg, Cheese & Paneer Tikka Grilled · Classic Chicken Club Sandwich' },
      { name: 'Regular · Cheesy · Peri Peri French Fries' },
      { name: 'Crispy Veg · Cheese Veg · Chicken · Chilli Cheese Burger' },
      { name: 'Veg Kathi Roll · Chicken Kathi Roll' },
    ],
  },
  {
    group: 'Quick Bites & World',
    title: 'Pasta, Pizza & Continental',
    image: '/images/rangrezza-pizza-real.jpg',
    items: [
      { name: 'Penne Arrabbiata · Fusilli Alfredo · Mac & Cheese' },
      { name: 'Farmhouse · Margherita · Hawaiian · Chicken Lovers Pizza' },
      { name: 'Tandoori Paneer Tikka Pizza · Tandoori Chicken Tikka Pizza' },
      { name: 'Cheeseball Pepper Roll · Cheese Chicken Ball · Crispy Fried Chicken · Bruschetta' },
    ],
  },
  {
    group: 'Tandoor & Kebabs',
    title: 'Tandoor Starters (Veg & Non-Veg)',
    image: '/images/rangrezza-tandoor-real.jpg',
    items: [
      { name: 'Tandoori, Mint & Achari Paneer Tikka · Paneer ke Sholay · Paneer Papdi' },
      { name: 'Tandoori & Malai Soya Chaap' },
      { name: 'Afghani Murgh · Garlic Murgh · Mint Chicken · Stuffed Tangdi Malai' },
      { name: 'Chicken Tikka Sharabi · Angara · Malai · Kesariya · Tandoori Chicken' },
      { name: 'Lahori Fish Tikka · Amritsari Fish · Amritsari Prawns' },
    ],
  },
  {
    group: 'Tandoor & Kebabs',
    title: 'Kebabs & Grand Platters',
    image: '/images/rangrezza-kebab-real.jpg',
    items: [
      { name: 'Hara Bhara · Walnut Seekh · Dahi ke Kebab · Dahi ke Sholey' },
      { name: 'Veg & Mushroom Galawat · Malai Seekh Kebab' },
      { name: 'Mutton Galawat · Shami · Cheese Seekh · Chicken Galawat · Tangdi Kebab' },
      { name: 'Tandoori Platter (Veg & Non-Veg) · Chinese Platter (Veg & Non-Veg)' },
      { name: 'Chinese & Tandoor Sizzlers (Veg & Non-Veg)' },
    ],
  },
  {
    group: 'Chinese',
    title: 'Chinese Starters & Wok',
    image: '/images/rangrezza-crispy-real.jpg',
    items: [
      { name: 'Spring Roll · Crispy Honey Chilly Potato · Veg Dimsums' },
      { name: 'Manchurian · Chilly Paneer · Paneer 65 · Green Garlic · Veg 99' },
      { name: 'Hakka · Chilly Garlic · Singapore · Schezwan Noodles & Fried Rice' },
      { name: 'Chicken Spring Roll · Chilly Chicken · Kung Pao · Chicken 65 · Majestic' },
      { name: 'Chicken Lollipop · Chilly Fish · Golden Fried Prawns · Chilly Egg' },
    ],
  },
  {
    group: 'Indian Mains',
    title: 'Indian Main Course (Veg)',
    image: '/images/rangrezza-indian-main.jpg',
    items: [
      { name: 'Paneer Lababdar · Butter Masala · Kadhai · Handi · Matki · Teen Mirch' },
      { name: 'Paneer Methi Malai · Khushrang · Tikka Jalfrezi · Mushroom Matar Masala' },
      { name: 'Soya Chaap Silbatta (Rangrezza Spl.) · Malai Kofta · Kaju Korma' },
      { name: 'Stuffed Tomato & Capsicum · Dum Aloo Banarasi · Veg Kolhapuri' },
      { name: 'Aloo Gobhi Adraki · Aloo Jeera · Mix Veg · Dal Tadka · Dal Makhani' },
    ],
  },
  {
    group: 'Indian Mains',
    title: 'Indian Main Course (Non-Veg)',
    image: '/images/dish-butter-chicken.jpg',
    items: [
      { name: 'Rara Murgh · Butter Chicken · Chicken Khurchan · Kadhai · Bhuna Murgh' },
      { name: 'Chicken Silbatta · Matki · Handi · Lababdar · Begum Bahar · Kali Mirch' },
      { name: 'Chicken Bundelkhandi · Afghani Chicken Curry · Chicken Tikka Masala' },
      { name: 'Bakre ke Nakhre (Signature) · Punjabi Mutton · Peshawari · Rogan Josh' },
      { name: 'Mutton Chops · Hari Mirch Gosht · Mutton Jahangiri' },
      { name: 'Bengali Fish · Sarson wali Machli · Amritsari Fish Curry · Egg Curry' },
    ],
  },
  {
    group: 'Breads, Biryani & Sweets',
    title: 'Breads, Rice & Biryani',
    image: '/images/dish-biryani.jpg',
    items: [
      { name: 'Tandoori Roti · Butter, Garlic & Cheese Naan · Missi Roti' },
      { name: 'Laccha & Pudina Parantha · Aloo, Pyaaz & Paneer Kulcha · Bread Basket' },
      { name: 'Steamed & Jeera Rice · Veg & Peas Pulao' },
      { name: 'Rangrezza Spl. Chicken Biryani · Chicken Tikka · Mutton · Veg & Soya Chaap Biryani' },
    ],
  },
  {
    group: 'Breads, Biryani & Sweets',
    title: 'Desserts, Bakery & Ice Cream',
    image: '/images/dish-jalebi.jpg',
    items: [
      { name: 'Kesari Jalebi with Rabri · Shahi Tukda · Kesari Kheer · Moong Dal Halwa' },
      { name: 'Gulab Jamun (Hot / with Ice-Cream) · Brownie with Ice Cream' },
      { name: 'Cream Cheese · Mousse · Dark Chocolate · Pineapple · Butterscotch Pastry' },
      { name: 'Vanilla · Chocolate · Mango · Strawberry · Butterscotch · Tutti Frutti · Coffee' },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'dining-pods',
    number: '01',
    title: 'Rangrezza 3.0 Dining Pods',
    tag: 'Sculptural Timber Architecture',
    description:
      'Step inside sculptural curved timber pods framed by backlit travertine niches and warm ambient lighting — designed for unhurried conversations and celebratory dinners.',
    image: '/images/bright-hero.jpg',
    secondaryImage: '/images/rangrezza-dining-real.jpg',
  },
  {
    id: 'ruhani-rooftop',
    number: '02',
    title: 'Ruhani Rooftop Terrace',
    tag: 'Open-Air & Twilight',
    description:
      'Beneath Gorakhpur’s evening sky, brass pendant lanterns and lush botanicals frame candlelit linen tables for unforgettable al fresco gatherings.',
    image: '/images/ambience-rooftop.jpg',
    secondaryImage: '/images/rangrezza-lounge-1.jpg',
  },
  {
    id: 'banquet-hall',
    number: '03',
    title: 'Grand Banquet Hall',
    tag: 'Weddings & Galas · Custom Seating',
    description:
      'From intimate engagements and milestone anniversaries to grand gala receptions, our banquet spaces pair architectural grandeur with warm hospitality.',
    image: '/images/hero-interior.jpg',
    secondaryImage: '/images/rangrezza-reception.jpg',
  },
  {
    id: 'heritage-lounge',
    number: '04',
    title: 'Backlit Heritage Sanctuary',
    tag: 'Signature Rangrezza Lounge',
    description:
      'Hand-sculpted travertine walls and custom warm-lit art installations set the tone for memorable family dinners at 2nd Floor, Arbit 30.',
    image: '/images/rangrezza-dining-real.jpg',
    secondaryImage: '/images/bright-rooftop.jpg',
  },
];

export const CHEF_SPECIAL = {
  badge: "Chef's Tasting Table · Limited Nightly",
  title: 'Rara Murgh & Royal Indian Thali',
  chefName: 'Chef Devendra Pratap',
  chefRole: 'Executive Culinary Director, Rangrezza 3.0',
  description:
    'Slow-braised over twenty-four hours in copper lagans, our signature Rara Murgh unites tender bone-in chicken with hand-minced spiced reduction, heirloom curries, and blistered tandoori breads.',
  price: '₹890',
  image: '/images/rangrezza-indian-main.jpg',
  highlights: [
    { label: 'Pampore Saffron', detail: 'First-harvest crimson threads', img: '/images/rangrezza-sizzler-real.jpg' },
    { label: 'Live Charcoal', detail: 'Smoked tableside under cloche', img: '/images/rangrezza-tandoor-real.jpg' },
    { label: 'Artisanal Breads', detail: 'Blistered in clay tandoor', img: '/images/rangrezza-rolls-real.jpg' },
  ],
};

export const AMBIENCE_GALLERY = [
  { title: 'Curved Bamboo Pods', space: 'Rangrezza 3.0', category: 'Interiors', image: '/images/rangrezza-pods-real.jpg' },
  { title: 'Sculpted Travertine Niches', space: 'Medical College Rd', category: 'Interiors', image: '/images/rangrezza-niches-real.jpg' },
  { title: 'Signature Wall Crest', space: 'Heritage Lounge', category: 'Interiors', image: '/images/rangrezza-wall-logo.jpg' },
  { title: 'Mural & Dining Alcove', space: 'Private Dining', category: 'Interiors', image: '/images/rangrezza-art-dining.jpg' },
  { title: 'Warm Reception Foyer', space: 'Hospitality', category: 'Interiors', image: '/images/rangrezza-reception.jpg' },
  { title: 'Timber Pod Perspective', space: 'Events', category: 'Interiors', image: '/images/rangrezza-pods-2.jpg' },
  { title: 'Sunlit Dining Tables', space: 'Main Hall', category: 'Interiors', image: '/images/gal-interiors-1.jpg' },
  { title: 'Plush Booth Seating', space: 'Lounge Area', category: 'Interiors', image: '/images/gal-interiors-2.jpg' },
  { title: 'Grand Banquet Chandelier', space: 'Celebration Hall', category: 'Interiors', image: '/images/gal-interiors-3.jpg' },
  { title: 'Artisanal Wall Gallery', space: 'Dining Wing', category: 'Interiors', image: '/images/gal-interiors-4.jpg' },
  { title: 'Circular Pod Dining', space: 'Family Zone', category: 'Interiors', image: '/images/gal-interiors-5.jpg' },
  { title: 'Evening Pod Glow', space: 'Rangrezza 3.0', category: 'Interiors', image: '/images/gal-interiors-6.jpg' },
  { title: 'Vibrant Craft Mocktails', space: 'Neurons Bar', category: 'Culinary', image: '/images/gal-mocktails.jpg' },
  { title: 'Grilled Club Sandwiches', space: 'World Kitchen', category: 'Culinary', image: '/images/gal-sandwiches.jpg' },
  { title: 'Italian Penne & Olives', space: 'Continental', category: 'Culinary', image: '/images/gal-pasta.jpg' },
  { title: 'Platter & Artisan Breads', space: 'Tandoor Kitchen', category: 'Culinary', image: '/images/gal-breads.jpg' },
];

export const TESTIMONIALS = [
  {
    quote: 'Rangrezza 3.0 feels less like a restaurant and more like a sunlit architectural sanctuary. From the sculpted timber pods to the copper-handi biryani, every detail carries quiet luxury.',
    author: 'Aarav Singhania',
    role: 'Architect & Hospitality Critic',
    occasion: 'Anniversary Lunch · Dining Pods',
    image: '/images/rangrezza-platter-real.jpg',
    rating: 5,
  },
  {
    quote: 'We hosted our family milestone celebration at the Rangrezza Banquet Hall. The warmth of the staff, the live tandoor starters, and the saffron rabri jalebi left every guest mesmerized.',
    author: 'Dr. Meenakshi Verma',
    role: 'Senior Consultant, Gorakhpur',
    occasion: 'Family Banquet · 140 Guests',
    image: '/images/rangrezza-banquet-real.jpg',
    rating: 5,
  },
  {
    quote: 'Every dish looks like art and tastes extraordinary — especially the sizzling platters paired with blistered garlic naan and Kesari Jalebi.',
    author: 'Rohan & Kritika Malhotra',
    role: 'Culinary Travellers',
    occasion: 'Weekend Tasting · Terrace',
    image: '/images/rangrezza-sizzler-real.jpg',
    rating: 5,
  },
];
