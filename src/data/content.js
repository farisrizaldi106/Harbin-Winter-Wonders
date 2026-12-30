export const formatTemp = (celsius, unit = 'C') => {
  if (unit === 'F') {
    const f = Math.round((celsius * 9) / 5 + 32);
    return `${f}°F`;
  }
  return `${celsius}°C`;
};

export const HERO_WEATHER = {
  tempC: -24,
  feelsLikeC: -31,
  coordinates: '45.77°N · 126.56°E',
};

export const ATTRACTION_META = [
  {
    id: 'imperial-ice-castles',
    image: '/images/attraction-castles.jpg',
    idealTempC: -22,
    featured: true,
  },
  {
    id: 'super-ice-slide',
    image: '/images/attraction-slide.jpg',
    idealTempC: -20,
    featured: false,
  },
  {
    id: 'midnight-illumination',
    image: '/images/attraction-illumination.jpg',
    idealTempC: -24,
    featured: false,
  },
  {
    id: 'snowflake-ferris-wheel',
    image: '/images/attraction-wheel.jpg',
    idealTempC: -23,
    featured: false,
  },
  {
    id: 'international-sculptures',
    image: '/images/attraction-sculptures.jpg',
    idealTempC: -22,
    featured: false,
  },
  {
    id: 'glacial-lounges',
    image: null,
    variant: 'refuge',
    idealTempC: -25,
    indoorTempC: 22,
    featured: false,
  },
];
