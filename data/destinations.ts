export type BudgetCategory = 'under1000' | '1000-2000' | '2000-4000' | 'luxury';
export type TravelMood =
  | 'food'
  | 'nature'
  | 'beach'
  | 'culture'
  | 'shopping'
  | 'nightlife'
  | 'photography'
  | 'history'
  | 'mountains'
  | 'relaxing'
  | 'adventure';
export type TripLength = 'weekend' | '3-5days' | '1week' | '2weeks+';
export type StartingPoint = 'singapore' | 'china' | 'malaysia' | 'anywhere';

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  latitude: number;
  longitude: number;
  description: string;
  imageUrl: string;
  tags: TravelMood[];
  estimatedBudget: number; // USD from Singapore
  budgetCategory: BudgetCategory;
  recommendedDays: number;
  bestSeason: string;
  topPlaces: string[];
  foods: string[];
  itinerary: ItineraryDay[];
  whyGo: string;
  fromSingaporeFlightHours: number;
}

export interface Filters {
  budget: BudgetCategory[];
  tripLength: TripLength[];
  mood: TravelMood[];
  startingPoint: StartingPoint;
}

export const destinations: Destination[] = [
  {
    id: 'xiamen',
    name: 'Xiamen',
    country: 'China',
    region: 'Fujian Province',
    latitude: 24.4798,
    longitude: 118.0894,
    description:
      'Xiamen is a relaxed coastal city in Fujian with island scenery, seafood, coffee streets, old colonial architecture and a laid-back creative vibe.',
    imageUrl:
      'https://images.unsplash.com/photo-1588598198321-9735fd9a4e9c?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'culture', 'photography', 'relaxing', 'history', 'beach'],
    estimatedBudget: 800,
    budgetCategory: 'under1000',
    recommendedDays: 3,
    bestSeason: 'October to April',
    topPlaces: [
      'Gulangyu Island',
      'Zhongshan Road',
      'Shapowei Art Village',
      'Xiamen University',
      'Jimei School Village',
    ],
    foods: [
      'Shacha noodles',
      'Oyster omelette',
      'Seafood hotpot',
      'Peanut soup',
      'Wonton in clear broth',
    ],
    itinerary: [
      {
        day: 1,
        title: 'City & Coffee Culture',
        activities:
          'Zhongshan Road pedestrian street → Shapowei coffee and art village → sunset at the beach → seafood dinner',
      },
      {
        day: 2,
        title: 'Gulangyu Island',
        activities:
          'Morning ferry to Gulangyu → Piano Museum → colonial villas → Sunlight Rock → seafood lunch → afternoon wander',
      },
      {
        day: 3,
        title: 'History & Coast',
        activities:
          'Xiamen University campus → Jimei School Village → coastal cycling path → farewell shacha noodles',
      },
    ],
    whyGo:
      'Perfect for those seeking a slower pace in China. Gulangyu Island feels like stepping into a European colonial fairy tale with Chinese soul. The shacha noodles alone are worth the trip.',
    fromSingaporeFlightHours: 2.5,
  },
  {
    id: 'fuzhou',
    name: 'Fuzhou',
    country: 'China',
    region: 'Fujian Province',
    latitude: 26.0745,
    longitude: 119.2965,
    description:
      'Fuzhou is an ancient provincial capital with famous hot springs, preserved historic lanes, exceptional Fujianese cuisine, and almost zero tourist crowds.',
    imageUrl:
      'https://images.unsplash.com/photo-1599237278571-5fad6e2e40c0?auto=format&fit=crop&w=800&q=80',
    tags: ['history', 'food', 'culture', 'relaxing', 'photography'],
    estimatedBudget: 700,
    budgetCategory: 'under1000',
    recommendedDays: 3,
    bestSeason: 'October to March',
    topPlaces: [
      'Three Lanes and Seven Alleys',
      'Gu Shan Mountain',
      'West Lake Park',
      'Lin Zexu Memorial',
      'Fuzhou Hot Spring Park',
    ],
    foods: [
      'Fish balls',
      'Buddha Jumps Over the Wall',
      'Lychee pork',
      'Fuzhou noodles (Tsamien)',
      'Oyster cake',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Historic Lanes',
        activities:
          'Three Lanes and Seven Alleys exploration → Fujianese snack tasting → evening hot spring soak',
      },
      {
        day: 2,
        title: 'Mountain & Parks',
        activities:
          'Gu Shan scenic area → Yongquan Temple → West Lake Park stroll → local market evening',
      },
      {
        day: 3,
        title: 'Culture & Farewell',
        activities:
          'Min River waterfront walk → Lin Zexu Museum → farewell Buddha Jumps Over the Wall banquet',
      },
    ],
    whyGo:
      'One of China\'s most underrated cities. Authentic Fujianese culture, natural hot springs, and a pace of life that feels genuinely local rather than touristic.',
    fromSingaporeFlightHours: 2.5,
  },
  {
    id: 'chengdu',
    name: 'Chengdu',
    country: 'China',
    region: 'Sichuan Province',
    latitude: 30.5728,
    longitude: 104.0668,
    description:
      'Chengdu is a city of giant pandas, mouthwatering spicy cuisine, teahouse culture, and a population that has mastered the art of slow living.',
    imageUrl:
      'https://images.unsplash.com/photo-1573610303-5b4e0bb8e18c?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'nature', 'culture', 'photography', 'relaxing'],
    estimatedBudget: 900,
    budgetCategory: 'under1000',
    recommendedDays: 4,
    bestSeason: 'March to June, September to November',
    topPlaces: [
      'Chengdu Research Base of Giant Panda Breeding',
      'Jinli Ancient Street',
      'Kuanzhai Alley',
      'Leshan Giant Buddha (day trip)',
      'Mount Qingcheng',
    ],
    foods: [
      'Mapo tofu',
      'Sichuan hotpot',
      'Dan dan noodles',
      'Kung pao chicken',
      'Rabbit head (local delicacy)',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Pandas & History',
        activities:
          'Early panda base visit → Jinli Ancient Street lunch → Wuhou Shrine → teahouse afternoon',
      },
      {
        day: 2,
        title: 'Spice & Culture',
        activities:
          'Kuanzhai Alley breakfast → Sichuan cuisine cooking class → hotpot dinner experience',
      },
      {
        day: 3,
        title: 'Mountain Day Trip',
        activities:
          'Mount Qingcheng Taoist temples → cable car → scenic lunch → return to city',
      },
      {
        day: 4,
        title: 'Local Life',
        activities:
          'Morning tai chi in People\'s Park → local market → farewell mapo tofu',
      },
    ],
    whyGo:
      'Chengdu will ruin you for other cities. The combination of adorable pandas in the morning and face-numbing hotpot at night is absolutely unmatched anywhere in the world.',
    fromSingaporeFlightHours: 3.5,
  },
  {
    id: 'chongqing',
    name: 'Chongqing',
    country: 'China',
    region: 'Chongqing Municipality',
    latitude: 29.5630,
    longitude: 106.5516,
    description:
      'Chongqing is a stunning mountain city carved into river cliffs, famous for its fiery hotpot, neon-lit night markets, and dramatic cyberpunk-esque skyline.',
    imageUrl:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'photography', 'nightlife', 'culture', 'adventure'],
    estimatedBudget: 900,
    budgetCategory: 'under1000',
    recommendedDays: 3,
    bestSeason: 'September to November',
    topPlaces: [
      'Hongya Cave',
      'Ciqikou Ancient Town',
      'Liberation Monument',
      'Eling Park viewpoint',
      'Chaotianmen Pier',
    ],
    foods: [
      'Chongqing hotpot',
      'Xiaomian spicy noodles',
      'Chicken with peppers',
      'Suan la fen (hot and sour noodles)',
      'Grilled skewers',
    ],
    itinerary: [
      {
        day: 1,
        title: 'The Neon City',
        activities:
          'Arrive → Hongya Cave at sunset → riverside dinner → Liberation Monument night walk',
      },
      {
        day: 2,
        title: 'Ancient & Modern',
        activities:
          'Ciqikou ancient town morning → cable car ride across the river → Eling Park panorama → hotpot dinner',
      },
      {
        day: 3,
        title: 'River & Farewell',
        activities:
          'Chaotianmen Pier → Yangtze River cruise → xiaomian breakfast → depart',
      },
    ],
    whyGo:
      'Chongqing looks like a sci-fi movie set. The combination of misty river valleys, vertical city layers, and the most intense hotpot on Earth makes it utterly unforgettable.',
    fromSingaporeFlightHours: 3.5,
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    region: 'Kanto Region',
    latitude: 35.6762,
    longitude: 139.6503,
    description:
      'Tokyo is the ultimate city of contrasts — ancient temples beside futuristic skyscrapers, silent zen gardens next to neon-soaked arcades. An unparalleled urban adventure.',
    imageUrl:
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'shopping', 'culture', 'nightlife', 'photography', 'history'],
    estimatedBudget: 2000,
    budgetCategory: '1000-2000',
    recommendedDays: 7,
    bestSeason: 'March to May (cherry blossom), October to November',
    topPlaces: [
      'Shibuya Crossing',
      'Senso-ji Temple',
      'Shinjuku',
      'Akihabara',
      'Tsukiji Outer Market',
    ],
    foods: [
      'Ramen',
      'Sushi & sashimi',
      'Tempura',
      'Wagyu beef',
      'Matcha everything',
    ],
    itinerary: [
      {
        day: 1,
        title: 'East Tokyo',
        activities: 'Senso-ji Temple → Nakamise shopping street → Akihabara electronics & anime',
      },
      {
        day: 2,
        title: 'West Tokyo',
        activities: 'Shibuya Crossing → Harajuku Takeshita Street → Meiji Shrine → Shinjuku evening',
      },
      {
        day: 3,
        title: 'Food & Markets',
        activities: 'Tsukiji outer market breakfast → teamLab digital art → Odaiba waterfront',
      },
      { day: 4, title: 'Day Trip', activities: 'Nikko or Kamakura day trip' },
      { day: 5, title: 'Local Tokyo', activities: 'Yanaka old neighborhood → vintage Shimokitazawa → ramen crawl' },
      { day: 6, title: 'Pop Culture', activities: 'Pokemon Center → Studio Ghibli Museum (book ahead) → Ikebukuro' },
      { day: 7, title: 'Final Day', activities: 'Last sushi breakfast → Ueno Park → souvenir shopping' },
    ],
    whyGo:
      'Tokyo will overwhelm you in the best possible way. The precision, the food culture, the sheer density of experiences — nowhere else on Earth packs so much into one city.',
    fromSingaporeFlightHours: 7,
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Kansai Region',
    latitude: 35.0116,
    longitude: 135.7681,
    description:
      'Kyoto is Japan\'s cultural soul — a city of 1,600 temples, geisha districts, bamboo groves, and seasonal beauty that changes with every month.',
    imageUrl:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    tags: ['history', 'culture', 'photography', 'nature', 'relaxing'],
    estimatedBudget: 1800,
    budgetCategory: '1000-2000',
    recommendedDays: 5,
    bestSeason: 'March to May, November',
    topPlaces: [
      'Fushimi Inari Shrine',
      'Arashiyama Bamboo Grove',
      'Kinkaku-ji (Golden Pavilion)',
      'Gion District',
      'Philosopher\'s Path',
    ],
    foods: [
      'Kaiseki multi-course meal',
      'Tofu cuisine',
      'Matcha sweets',
      'Obanzai Kyoto-style sides',
      'Ramen at Nishiki Market',
    ],
    itinerary: [
      { day: 1, title: 'Eastern Kyoto', activities: 'Fushimi Inari early morning → Sanjusangen-do → Gion evening walk' },
      { day: 2, title: 'Bamboo & Gold', activities: 'Arashiyama bamboo grove → Tenryu-ji garden → Kinkaku-ji' },
      { day: 3, title: 'Temples Deep Dive', activities: 'Ryoan-ji rock garden → Nijo Castle → Philosopher\'s Path' },
      { day: 4, title: 'Nishiki & Markets', activities: 'Nishiki Market → Gion Matsuri exploration → sake evening' },
      { day: 5, title: 'Final Morning', activities: 'Early Fushimi Inari revisit → Nishiki breakfast → depart' },
    ],
    whyGo:
      'Kyoto is everything you imagined Japan to be before you arrived. The red torii gates, the geisha glimpses, the autumn maples — it feels like walking through a living painting.',
    fromSingaporeFlightHours: 7,
  },
  {
    id: 'osaka',
    name: 'Osaka',
    country: 'Japan',
    region: 'Kansai Region',
    latitude: 34.6937,
    longitude: 135.5023,
    description:
      'Osaka is Japan\'s kitchen and its comedy capital — a loud, loveable city where food culture reigns supreme and everyone seems genuinely happier than everywhere else.',
    imageUrl:
      'https://images.unsplash.com/photo-1444361080889-91db8dc45cf3?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'nightlife', 'shopping', 'culture', 'photography'],
    estimatedBudget: 1700,
    budgetCategory: '1000-2000',
    recommendedDays: 4,
    bestSeason: 'March to May, October to November',
    topPlaces: [
      'Dotonbori',
      'Osaka Castle',
      'Kuromon Ichiba Market',
      'Shinsekai',
      'Namba',
    ],
    foods: ['Takoyaki', 'Okonomiyaki', 'Kushikatsu', 'Ramen', 'Yakiniku BBQ'],
    itinerary: [
      { day: 1, title: 'Dotonbori Arrival', activities: 'Dotonbori neon district → Glico Man sign → street food crawl → Shinsaibashi shopping' },
      { day: 2, title: 'Castle & Market', activities: 'Osaka Castle morning → Kuromon Market lunch → Shinsekai retro area' },
      { day: 3, title: 'Day Trip to Nara', activities: 'Deer park in Nara → Todai-ji Temple → return for evening BBQ' },
      { day: 4, title: 'Last Bites', activities: 'Tsuruhashi Koreatown → takoyaki workshop → farewell Dotonbori' },
    ],
    whyGo:
      'Osaka\'s food scene is so good it has a phrase for it: kuidaore, "eat until you drop." The city\'s warmth and casual energy make it many travelers\' favorite place in Japan.',
    fromSingaporeFlightHours: 6.5,
  },
  {
    id: 'seoul',
    name: 'Seoul',
    country: 'South Korea',
    region: 'Seoul Capital Area',
    latitude: 37.5665,
    longitude: 126.9780,
    description:
      'Seoul is where 5,000 years of history collides with K-pop, street fashion, and one of the most vibrant food scenes in Asia.',
    imageUrl:
      'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'shopping', 'culture', 'nightlife', 'history', 'photography'],
    estimatedBudget: 1600,
    budgetCategory: '1000-2000',
    recommendedDays: 5,
    bestSeason: 'April to June, September to November',
    topPlaces: [
      'Gyeongbokgung Palace',
      'Myeongdong',
      'Bukchon Hanok Village',
      'Hongdae',
      'Insadong',
    ],
    foods: [
      'Korean BBQ',
      'Bibimbap',
      'Tteokbokki',
      'Samgyeopsal',
      'Banana milk and street snacks',
    ],
    itinerary: [
      { day: 1, title: 'Royal Seoul', activities: 'Gyeongbokgung Palace in hanbok → Bukchon Hanok Village → Insadong art street' },
      { day: 2, title: 'Shopping & K-pop', activities: 'Myeongdong skin care street → K-Star Road in Gangnam → Hongdae indie music scene' },
      { day: 3, title: 'Korean BBQ Day', activities: 'Namdaemun market breakfast → Mangwon market → evening BBQ feast' },
      { day: 4, title: 'DMZ or Namsam', activities: 'Namsan Tower cable car → N Seoul Tower views → Itaewon evening' },
      { day: 5, title: 'Final Haul', activities: 'Dongdaemun Design Plaza → last Korean BBQ → airport' },
    ],
    whyGo:
      'Seoul has an electric energy unlike anywhere else. The food, the fashion, the palaces, the late-night street food scenes — it moves fast and rewards those who keep up.',
    fromSingaporeFlightHours: 6.5,
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    region: 'Central Thailand',
    latitude: 13.7563,
    longitude: 100.5018,
    description:
      'Bangkok is a beautiful chaos — a city of golden temples, floating markets, legendary street food, rooftop bars, and a nightlife scene that never sleeps.',
    imageUrl:
      'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'culture', 'nightlife', 'shopping', 'history', 'photography'],
    estimatedBudget: 1200,
    budgetCategory: '1000-2000',
    recommendedDays: 5,
    bestSeason: 'November to February',
    topPlaces: [
      'Grand Palace & Wat Phra Kaew',
      'Wat Arun',
      'Chatuchak Weekend Market',
      'Khao San Road',
      'Damnoen Saduak Floating Market',
    ],
    foods: [
      'Pad thai',
      'Som tam papaya salad',
      'Mango sticky rice',
      'Tom yum soup',
      'Street-side satay',
    ],
    itinerary: [
      { day: 1, title: 'Temple Trail', activities: 'Grand Palace → Wat Pho reclining Buddha → Wat Arun sunset → riverside dinner' },
      { day: 2, title: 'Markets & Street Food', activities: 'Chatuchak market → street food lunch → Chinatown evening food crawl' },
      { day: 3, title: 'Canal Life', activities: 'Floating market day trip → canal boat tour → Khao San Road evening' },
      { day: 4, title: 'Modern Bangkok', activities: 'ICONSIAM mall → Lumpini Park → rooftop bar sundowner' },
      { day: 5, title: 'Final Morning', activities: 'Street pad thai breakfast → Jim Thompson House → airport' },
    ],
    whyGo:
      'Bangkok is the perfect gateway into Southeast Asia. The golden temples alone justify the trip, but the street food at night is where the city truly comes alive.',
    fromSingaporeFlightHours: 2.5,
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Lesser Sunda Islands',
    latitude: -8.3405,
    longitude: 115.0920,
    description:
      'Bali is a spiritual island paradise of terraced rice fields, Hindu temples, world-class surf, wellness retreats, and an art scene unlike anywhere in Asia.',
    imageUrl:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    tags: ['beach', 'nature', 'relaxing', 'culture', 'photography', 'adventure'],
    estimatedBudget: 1300,
    budgetCategory: '1000-2000',
    recommendedDays: 7,
    bestSeason: 'April to October',
    topPlaces: [
      'Ubud Rice Terraces',
      'Tanah Lot Temple',
      'Seminyak Beach',
      'Sacred Monkey Forest',
      'Mount Batur Volcano',
    ],
    foods: [
      'Nasi goreng',
      'Babi guling (suckling pig)',
      'Satay lilit',
      'Lawar',
      'Fresh coconuts',
    ],
    itinerary: [
      { day: 1, title: 'Ubud Arrival', activities: 'Arrive Ubud → Sacred Monkey Forest → evening dance performance' },
      { day: 2, title: 'Rice Terraces', activities: 'Tegallalang rice terraces at sunrise → cooking class → art market' },
      { day: 3, title: 'Volcano Sunrise', activities: 'Mount Batur pre-dawn hike → hot springs → afternoon rest' },
      { day: 4, title: 'Temple Day', activities: 'Tanah Lot sunset temple → Seminyak beach arrival → seafood dinner' },
      { day: 5, title: 'Beach Life', activities: 'Seminyak surf lesson → beach club afternoon → Ku De Ta sunset' },
      { day: 6, title: 'Uluwatu', activities: 'Uluwatu cliff temple → Kecak fire dance → Jimbaran bay seafood' },
      { day: 7, title: 'Spa & Farewell', activities: 'Balinese massage → Canggu coffee → airport' },
    ],
    whyGo:
      'Bali has a spiritual energy that sinks into you slowly. The rice terraces at golden hour, the temple incense at dawn, the surf at dusk — it rewires something in your soul.',
    fromSingaporeFlightHours: 2.5,
  },
  {
    id: 'taipei',
    name: 'Taipei',
    country: 'Taiwan',
    region: 'Northern Taiwan',
    latitude: 25.0330,
    longitude: 121.5654,
    description:
      'Taipei is Asia\'s friendliest city — a compact, efficient paradise of night markets, hot springs, mountain hikes, and a food scene that consistently tops global lists.',
    imageUrl:
      'https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'culture', 'nature', 'shopping', 'photography'],
    estimatedBudget: 1400,
    budgetCategory: '1000-2000',
    recommendedDays: 5,
    bestSeason: 'October to March',
    topPlaces: [
      'Taipei 101',
      'Shilin Night Market',
      'Jiufen Old Street',
      'Elephant Mountain',
      'Beitou Hot Springs',
    ],
    foods: [
      'Beef noodle soup',
      'Scallion pancakes',
      'Bubble milk tea',
      'Stinky tofu',
      'Pineapple cake',
    ],
    itinerary: [
      { day: 1, title: 'Classic Taipei', activities: 'Taipei 101 observation deck → Da\'an Park → Shilin Night Market feast' },
      { day: 2, title: 'Mountain & Springs', activities: 'Elephant Mountain sunrise hike → Beitou hot spring soak → Ximending shopping' },
      { day: 3, title: 'Jiufen Day Trip', activities: 'Jiufen old street → Spirited Away atmosphere → tea houses → gold museum' },
      { day: 4, title: 'Food Deep Dive', activities: 'Ningxia Night Market breakfast → tea plantation tour → Raohe market evening' },
      { day: 5, title: 'Final Morning', activities: 'National Palace Museum → last beef noodle soup → airport' },
    ],
    whyGo:
      'Taipei punches far above its weight. The locals are among the most warm and helpful in Asia, and the street food culture is so good it\'s almost impossible to have a bad meal.',
    fromSingaporeFlightHours: 4.5,
  },
  {
    id: 'hongkong',
    name: 'Hong Kong',
    country: 'China',
    region: 'Hong Kong SAR',
    latitude: 22.3193,
    longitude: 114.1694,
    description:
      'Hong Kong is a vertical city like no other — neon signs, dim sum breakfasts, tram rides up Victoria Peak, and a harbor skyline that sets the gold standard.',
    imageUrl:
      'https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'shopping', 'photography', 'culture', 'nightlife'],
    estimatedBudget: 1800,
    budgetCategory: '1000-2000',
    recommendedDays: 4,
    bestSeason: 'October to March',
    topPlaces: [
      'Victoria Peak',
      'Temple Street Night Market',
      'Mong Kok',
      'Lantau Island & Big Buddha',
      'Star Ferry Harbour Crossing',
    ],
    foods: [
      'Dim sum yum cha',
      'Roast goose',
      'Wonton noodle soup',
      'Egg tarts',
      'Milk tea',
    ],
    itinerary: [
      { day: 1, title: 'Classic HK', activities: 'Star Ferry crossing → Kowloon waterfront → Temple Street night market' },
      { day: 2, title: 'Peak & Island', activities: 'Victoria Peak tram at sunrise → Central escalator → Soho bars' },
      { day: 3, title: 'Lantau & Buddha', activities: 'Big Buddha cable car → Po Lin Monastery → Tung Chung outlet shopping' },
      { day: 4, title: 'Dim Sum Finale', activities: 'Tim Ho Wan dim sum → Hollywood Road antiques → harbor skyline farewell' },
    ],
    whyGo:
      'Hong Kong is a city that earns its "fragrant harbour" name at night. The symphony of lights, the dim sum tradition, and the unique cultural blend make it irreplaceable.',
    fromSingaporeFlightHours: 3.5,
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'Île-de-France',
    latitude: 48.8566,
    longitude: 2.3522,
    description:
      'Paris is the city that invented the idea of the city itself — boulevards built for strolling, cafés built for thinking, and museums built for losing track of time.',
    imageUrl:
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
    tags: ['culture', 'history', 'food', 'photography', 'relaxing', 'shopping'],
    estimatedBudget: 3500,
    budgetCategory: '2000-4000',
    recommendedDays: 7,
    bestSeason: 'April to June, September to October',
    topPlaces: [
      'Eiffel Tower',
      'Louvre Museum',
      'Montmartre & Sacré-Cœur',
      'Musée d\'Orsay',
      'Seine River cruise',
    ],
    foods: [
      'Croissant',
      'Steak frites',
      'Escargot',
      'Crème brûlée',
      'Macarons from Ladurée',
    ],
    itinerary: [
      { day: 1, title: 'Eiffel & River', activities: 'Eiffel Tower → Trocadéro → Seine cruise → Champs-Élysées evening' },
      { day: 2, title: 'Louvre Day', activities: 'Louvre (arrive early) → Tuileries Garden picnic → Palais Royal' },
      { day: 3, title: 'Montmartre', activities: 'Sacré-Cœur → artist studios → crêpe lunch → Moulin Rouge area' },
      { day: 4, title: 'Impressionists', activities: 'Musée d\'Orsay → Saint-Germain-des-Prés → Jazz club evening' },
      { day: 5, title: 'Versailles', activities: 'Palace of Versailles day trip → Hall of Mirrors → garden stroll' },
      { day: 6, title: 'Markets & Cafés', activities: 'Marché Bastille → Île de la Cité → Shakespeare and Company bookshop' },
      { day: 7, title: 'Final Walk', activities: 'Last café au lait → Père Lachaise → airport' },
    ],
    whyGo:
      'Paris rewards those who slow down. The magic isn\'t in the monuments — it\'s in the café corner where you sit for two hours watching the world pass by with a glass of wine.',
    fromSingaporeFlightHours: 13,
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    region: 'Greater London',
    latitude: 51.5074,
    longitude: -0.1278,
    description:
      'London is a city of layers — medieval towers beside Brutalist architecture, royal pomp beside punk culture, afternoon tea beside world-class curry houses.',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80',
    tags: ['history', 'culture', 'food', 'shopping', 'photography'],
    estimatedBudget: 4000,
    budgetCategory: '2000-4000',
    recommendedDays: 7,
    bestSeason: 'May to September',
    topPlaces: [
      'Tower of London',
      'British Museum',
      'Borough Market',
      'Notting Hill',
      'The Shard viewpoint',
    ],
    foods: [
      'Fish and chips',
      'Chicken tikka masala',
      'Sunday roast',
      'Afternoon tea',
      'Pie and mash',
    ],
    itinerary: [
      { day: 1, title: 'Royal London', activities: 'Buckingham Palace → St James\'s Park → Trafalgar Square → Covent Garden' },
      { day: 2, title: 'History & Art', activities: 'Tower of London → Tower Bridge → Tate Modern → Borough Market' },
      { day: 3, title: 'Museum Day', activities: 'British Museum → Bloomsbury walk → Carnaby Street shopping' },
      { day: 4, title: 'East London', activities: 'Brick Lane curry breakfast → Shoreditch street art → Columbia Flower Market' },
      { day: 5, title: 'West End', activities: 'Notting Hill → Hyde Park → West End theatre evening' },
      { day: 6, title: 'Day Trip', activities: 'Oxford or Bath day trip' },
      { day: 7, title: 'Final Afternoon', activities: 'The Shard views → last pub lunch → Heathrow' },
    ],
    whyGo:
      'London is impossibly deep. Every neighbourhood is its own city, every museum could swallow a week. The sheer scale of free world-class culture here is unmatched.',
    fromSingaporeFlightHours: 13,
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    region: 'New South Wales',
    latitude: -33.8688,
    longitude: 151.2093,
    description:
      'Sydney is a sun-drenched harbour city where world-famous beaches are just minutes from the CBD, and an outdoor lifestyle is the default setting.',
    imageUrl:
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
    tags: ['beach', 'nature', 'culture', 'food', 'photography', 'adventure'],
    estimatedBudget: 3500,
    budgetCategory: '2000-4000',
    recommendedDays: 7,
    bestSeason: 'September to November, March to May',
    topPlaces: [
      'Sydney Opera House',
      'Bondi Beach',
      'Harbour Bridge',
      'The Rocks',
      'Blue Mountains',
    ],
    foods: ['Flat white coffee', 'Meat pie', 'Sydney rock oysters', 'Barramundi fish', 'Tim Tam biscuits'],
    itinerary: [
      { day: 1, title: 'Iconic Sydney', activities: 'Opera House → Harbour Bridge walk → The Rocks historic area → Circular Quay' },
      { day: 2, title: 'Bondi Life', activities: 'Bondi Beach morning surf → coastal walk to Coogee → Bondi icebergs pool' },
      { day: 3, title: 'Blue Mountains', activities: 'Three Sisters → Scenic World → Leura village → Echo Point sunset' },
      { day: 4, title: 'Manly Ferry', activities: 'Manly Beach via ferry → Shelly Beach snorkel → harbour view sunset' },
      { day: 5, title: 'Culture & Food', activities: 'Art Gallery NSW → Darling Harbour → Chinatown yum cha' },
      { day: 6, title: 'Northern Beaches', activities: 'Palm Beach → Whale Beach → Avalon → Long Reef walk' },
      { day: 7, title: 'Final Swim', activities: 'Last Bondi sunrise → brunch → Kingsford Smith airport' },
    ],
    whyGo:
      'Sydney gives you something rare: a world-class city where the best things to do involve the sun, the sea, and being outdoors. The lifestyle here is genuinely enviable.',
    fromSingaporeFlightHours: 8,
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    region: 'City-State',
    latitude: 1.3521,
    longitude: 103.8198,
    description:
      'Singapore is the world\'s most efficient city-state — a gleaming, garden-filled metropolis where hawker food, rooftop infinity pools, and biodiversity coexist perfectly.',
    imageUrl:
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'shopping', 'culture', 'nightlife', 'nature'],
    estimatedBudget: 1500,
    budgetCategory: '1000-2000',
    recommendedDays: 4,
    bestSeason: 'February to April',
    topPlaces: [
      'Gardens by the Bay',
      'Marina Bay Sands',
      'Sentosa Island',
      'Chinatown & Little India',
      'Clarke Quay',
    ],
    foods: ['Chicken rice', 'Laksa', 'Char kway teow', 'Chilli crab', 'Kaya toast with eggs'],
    itinerary: [
      { day: 1, title: 'Marina Bay', activities: 'Gardens by the Bay Supertrees → Marina Bay Sands rooftop → Merlion Park' },
      { day: 2, title: 'Heritage Trails', activities: 'Chinatown temple → Little India → Arab Street → Clarke Quay night' },
      { day: 3, title: 'Sentosa', activities: 'Universal Studios Singapore → Siloso Beach → cable car views' },
      { day: 4, title: 'Hawker Finale', activities: 'Maxwell Food Centre chicken rice → Orchard Road shopping → airport' },
    ],
    whyGo:
      'Singapore is a city that genuinely works — clean, safe, green, and with hawker food that rivals any fine dining in the world. The perfect base for exploring Asia.',
    fromSingaporeFlightHours: 0,
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    region: 'Lazio',
    latitude: 41.9028,
    longitude: 12.4964,
    description:
      'Rome is an open-air museum where you trip over ancient ruins on the way to get gelato, and where every piazza has a story spanning two thousand years.',
    imageUrl:
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
    tags: ['history', 'culture', 'food', 'photography', 'relaxing'],
    estimatedBudget: 3000,
    budgetCategory: '2000-4000',
    recommendedDays: 5,
    bestSeason: 'April to June, September to October',
    topPlaces: ['Colosseum', 'Vatican & Sistine Chapel', 'Trevi Fountain', 'Roman Forum', 'Piazza Navona'],
    foods: ['Cacio e pepe', 'Supplì rice balls', 'Gelato', 'Pizza al taglio', 'Carbonara'],
    itinerary: [
      { day: 1, title: 'Ancient Rome', activities: 'Colosseum → Roman Forum → Palatine Hill → Trastevere dinner' },
      { day: 2, title: 'Vatican', activities: 'Vatican Museums → Sistine Chapel → St Peter\'s Basilica → Castel Sant\'Angelo' },
      { day: 3, title: 'Fountains & Piazzas', activities: 'Trevi Fountain → Spanish Steps → Piazza del Popolo → aperitivo evening' },
      { day: 4, title: 'Trastevere', activities: 'Borghese Gallery → Piazza Navona → evening Trastevere walk' },
      { day: 5, title: 'Last Gelato', activities: 'Campo de\' Fiori market → last pasta → Fiumicino airport' },
    ],
    whyGo:
      'Rome is history you can eat. The Colosseum is extraordinary, but so is the cacio e pepe in the trattoria next door. The city feeds both your mind and your appetite equally.',
    fromSingaporeFlightHours: 13,
  },
  {
    id: 'newyork',
    name: 'New York',
    country: 'United States',
    region: 'Northeast USA',
    latitude: 40.7128,
    longitude: -74.0060,
    description:
      'New York is the planet\'s most concentrated city — eight million stories packed into five boroughs, with a skyline that still stops hearts after a century of icons.',
    imageUrl:
      'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    tags: ['culture', 'food', 'shopping', 'nightlife', 'photography', 'history'],
    estimatedBudget: 4500,
    budgetCategory: 'luxury',
    recommendedDays: 7,
    bestSeason: 'April to June, September to November',
    topPlaces: [
      'Central Park',
      'Metropolitan Museum of Art',
      'Brooklyn Bridge',
      'Times Square',
      'High Line',
    ],
    foods: [
      'New York pizza slice',
      'Bagel with lox',
      'Pastrami sandwich',
      'Dim sum in Flushing',
      'Cheesecake',
    ],
    itinerary: [
      { day: 1, title: 'Manhattan Icons', activities: 'Central Park morning → Met Museum → Fifth Avenue → Times Square night' },
      { day: 2, title: 'Downtown', activities: 'Brooklyn Bridge walk → DUMBO → High Line → Chelsea Market' },
      { day: 3, title: 'Culture & Art', activities: 'MoMA → SoHo → Greenwich Village → jazz bar evening' },
      { day: 4, title: 'Brooklyn', activities: 'Brooklyn Flea market → Smorgasburg food market → Williamsburg bar hop' },
      { day: 5, title: 'Uptown & Queens', activities: 'Harlem soul food → Flushing dim sum → Citi Field area' },
      { day: 6, title: 'Museums & Markets', activities: 'American Museum of Natural History → Upper West Side → Zabar\'s deli' },
      { day: 7, title: 'Final New York', activities: 'One World Observatory → 9/11 Memorial → JFK' },
    ],
    whyGo:
      'New York doesn\'t inspire you — it pressurises you into becoming a better version of yourself. The city\'s velocity is its greatest gift and its greatest challenge.',
    fromSingaporeFlightHours: 18,
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    country: 'China',
    region: 'Eastern China',
    latitude: 31.2304,
    longitude: 121.4737,
    description:
      'Shanghai is China\'s most cosmopolitan city — a glamorous collision of 1930s Art Deco, futuristic skyscrapers, world-class restaurants, and a nightlife scene that rivals any global capital.',
    imageUrl:
      'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=800&q=80',
    tags: ['food', 'shopping', 'nightlife', 'culture', 'photography', 'history'],
    estimatedBudget: 1800,
    budgetCategory: '1000-2000',
    recommendedDays: 5,
    bestSeason: 'March to May, October to November',
    topPlaces: [
      'The Bund',
      'Yu Garden',
      'French Concession',
      'Pudong skyline',
      'Xintiandi',
    ],
    foods: [
      'Xiaolongbao (soup dumplings)',
      'Shengjianbao (pan-fried dumplings)',
      'Shanghai hairy crab (seasonal)',
      'Red-braised pork',
      'Scallion oil noodles',
    ],
    itinerary: [
      { day: 1, title: 'The Bund', activities: 'Bund waterfront walk → Pudong skyline view → Yu Garden → Nanjing Road' },
      { day: 2, title: 'French Concession', activities: 'Tianzifang lane art → French Concession café walk → Xintiandi evening' },
      { day: 3, title: 'Dumplings Day', activities: 'Din Tai Fung xiaolongbao → Shanghai Museum → Qibao water town' },
      { day: 4, title: 'Modern Shanghai', activities: 'Shanghai Tower observation → M50 art district → rooftop bar' },
      { day: 5, title: 'Local Life', activities: 'Morning tai chi on Bund → local wet market → farewell dumplings' },
    ],
    whyGo:
      'Shanghai makes other cities feel slow. The skyline across the Huangpu River at night is one of the great urban views in the world, and the food scene is at the top of its game.',
    fromSingaporeFlightHours: 4,
  },
  {
    id: 'beijing',
    name: 'Beijing',
    country: 'China',
    region: 'Northern China',
    latitude: 39.9042,
    longitude: 116.4074,
    description:
      'Beijing is the keeper of China\'s soul — home to the Great Wall, the Forbidden City, ancient hutong alleys, and a history that stretches back millennia.',
    imageUrl:
      'https://images.unsplash.com/photo-1508804185872-d7badad33f7d?auto=format&fit=crop&w=800&q=80',
    tags: ['history', 'culture', 'food', 'photography'],
    estimatedBudget: 1500,
    budgetCategory: '1000-2000',
    recommendedDays: 5,
    bestSeason: 'September to October, April to May',
    topPlaces: [
      'Great Wall of China',
      'Forbidden City',
      'Temple of Heaven',
      'Summer Palace',
      'Hutong lanes',
    ],
    foods: [
      'Peking duck',
      'Zhajiangmian noodles',
      'Jianbing street crepe',
      'Mongolian hotpot',
      'Tanghulu candied fruit',
    ],
    itinerary: [
      { day: 1, title: 'Imperial Core', activities: 'Tiananmen Square → Forbidden City → Jingshan Park → hutong rickshaw' },
      { day: 2, title: 'Great Wall', activities: 'Mutianyu section Great Wall (2hr drive) → cable car → sunset return' },
      { day: 3, title: 'Temples & Parks', activities: 'Temple of Heaven morning tai chi → Summer Palace afternoon' },
      { day: 4, title: 'Hutong Life', activities: 'Nanluoguxiang alley → Drum and Bell Towers → Peking duck dinner' },
      { day: 5, title: 'Final Morning', activities: 'Antique market → 798 art district → airport' },
    ],
    whyGo:
      'Standing on the Great Wall with clouds below you, looking at a structure that stretches to the horizon, you understand why people travel. Beijing is a place of genuine awe.',
    fromSingaporeFlightHours: 5.5,
  },
  {
    id: 'manila',
    name: 'Manila',
    country: 'Philippines',
    region: 'Metro Manila',
    latitude: 14.5995,
    longitude: 120.9842,
    description:
      'Manila is a city of contrasts and warmth — colonial fortresses, vibrant food markets, smiling locals, and the best gateway to the 7,000 islands of the Philippines.',
    imageUrl:
      'https://images.unsplash.com/photo-1597149840853-9b7f89a03e7d?auto=format&fit=crop&w=800&q=80',
    tags: ['culture', 'food', 'history', 'adventure', 'beach'],
    estimatedBudget: 900,
    budgetCategory: 'under1000',
    recommendedDays: 4,
    bestSeason: 'November to April',
    topPlaces: [
      'Intramuros (walled city)',
      'Rizal Park',
      'Binondo Chinatown',
      'BGC Taguig',
      'Manila Bay Sunset',
    ],
    foods: [
      'Adobo',
      'Lechon (roast pig)',
      'Sinigang sour soup',
      'Halo-halo dessert',
      'Balut (adventurous eaters)',
    ],
    itinerary: [
      { day: 1, title: 'Historic Manila', activities: 'Intramuros walled city → Fort Santiago → Manila Bay sunset' },
      { day: 2, title: 'Chinatown & Food', activities: 'Binondo Chinatown food tour → Quiapo market → BGC modern art' },
      { day: 3, title: 'Island Day Trip', activities: 'Corregidor Island ferry → WWII history → harbor return' },
      { day: 4, title: 'Final Bites', activities: 'Mercato Centrale brunch → Greenbelt mall → NAIA airport' },
    ],
    whyGo:
      'Manila is the launch pad for the Philippines\' stunning island chain. But the city itself surprises — Intramuros is genuinely atmospheric, and Filipino hospitality is the warmest in Asia.',
    fromSingaporeFlightHours: 3.5,
  },
];

export function filterDestinations(
  dests: Destination[],
  filters: Filters,
  searchQuery: string
): Destination[] {
  return dests.filter((dest) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matches =
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.description.toLowerCase().includes(q) ||
        dest.tags.some((t) => t.toLowerCase().includes(q)) ||
        dest.topPlaces.some((p) => p.toLowerCase().includes(q)) ||
        dest.foods.some((f) => f.toLowerCase().includes(q)) ||
        (q.includes('beach') && dest.tags.includes('beach')) ||
        (q.includes('mountain') && dest.tags.includes('mountains')) ||
        (q.includes('food') && dest.tags.includes('food')) ||
        (q.includes('history') && dest.tags.includes('history')) ||
        (q.includes('nature') && dest.tags.includes('nature')) ||
        (q.includes('china') &&
          (dest.country === 'China' ||
            ['xiamen', 'fuzhou', 'chengdu', 'chongqing', 'shanghai', 'beijing', 'hongkong'].includes(dest.id)));
      if (!matches) return false;
    }

    if (filters.budget.length > 0 && !filters.budget.includes(dest.budgetCategory)) return false;

    if (filters.mood.length > 0 && !filters.mood.some((m) => dest.tags.includes(m))) return false;

    if (filters.tripLength.length > 0) {
      const match = filters.tripLength.some((tl) => {
        if (tl === 'weekend') return dest.recommendedDays <= 2;
        if (tl === '3-5days') return dest.recommendedDays >= 3 && dest.recommendedDays <= 5;
        if (tl === '1week') return dest.recommendedDays >= 5 && dest.recommendedDays <= 9;
        if (tl === '2weeks+') return dest.recommendedDays >= 10;
        return true;
      });
      if (!match) return false;
    }

    return true;
  });
}

export function getRecommendations(params: {
  budget: BudgetCategory | '';
  days: string;
  vibe: TravelMood | '';
  avoid: string;
  startingPoint: string;
}): Destination[] {
  const scored = destinations
    .map((dest) => {
      let score = 0;

      if (params.budget && dest.budgetCategory === params.budget) score += 40;
      else if (params.budget) {
        const order: BudgetCategory[] = ['under1000', '1000-2000', '2000-4000', 'luxury'];
        const diff = Math.abs(order.indexOf(dest.budgetCategory) - order.indexOf(params.budget));
        score += Math.max(0, 20 - diff * 10);
      }

      if (params.vibe && dest.tags.includes(params.vibe)) score += 35;

      if (params.days) {
        const days = parseInt(params.days);
        if (!isNaN(days)) {
          const diff = Math.abs(dest.recommendedDays - days);
          score += Math.max(0, 20 - diff * 2);
        }
      }

      if (
        params.avoid &&
        (dest.country.toLowerCase().includes(params.avoid.toLowerCase()) ||
          dest.name.toLowerCase().includes(params.avoid.toLowerCase()))
      ) {
        score -= 200;
      }

      return { dest, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ dest }) => dest);

  return scored;
}
