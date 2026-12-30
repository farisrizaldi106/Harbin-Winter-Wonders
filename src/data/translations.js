export const LANGUAGES = [
  { code: 'EN', htmlLang: 'en', name: 'English' },
  { code: 'ID', htmlLang: 'id', name: 'Bahasa Indonesia' },
  { code: 'ZH', htmlLang: 'zh-Hans', name: '简体中文' },
  { code: 'JA', htmlLang: 'ja', name: '日本語' },
  { code: 'RU', htmlLang: 'ru', name: 'Русский' },
];

export const TRANSLATIONS = {
  EN: {
    metaTitle: 'Harbin Winter Wonders — Harbin Ice & Snow World Guide',
    brandSecondary: 'Winter Wonders',
    nav: {
      attractions: 'Attractions',
      survivalGuide: 'Survival Guide',
      visitorInfo: 'Visitor Info',
      planVisit: 'Plan Visit',
      planYourVisit: 'Plan Your Visit',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      temperatureLabel: 'Temperature Display',
      languageLabel: 'Language',
      themeLabel: 'Appearance',
      darkMode: 'Dark',
      lightMode: 'Light',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      primaryAria: 'Primary navigation',
      mobileAria: 'Mobile navigation',
      tempUnitAria: 'Temperature unit',
    },
    hero: {
      feelsLike: 'Feels like',
      condition: 'Typical Winter Night',
      switchTo: 'Switch to',
      headlineLine1: 'Sculpted by Ice.',
      headlineLine2: 'Illuminated by Night.',
      subheadline:
        'Step inside the world’s grandest winter kingdom. Carved fresh every season from Songhua River crystal, Harbin Ice & Snow World transforms subzero Arctic nights into an unforgettable symphony of glass architecture and neon light.',
      primaryCta: 'Explore Attractions',
      secondaryCta: 'Subzero Survival Guide',
      scroll: 'Scroll',
      scrollAria: 'Scroll to main attractions',
      heroImgAlt:
        'Illuminated monumental ice castles of Harbin Ice & Snow World glowing in cyan and deep blue at night',
      stats: [
        { value: '1M m²', label: 'Park Grounds' },
        { value: '250k m³', label: 'Songhua River Ice' },
        { value: '500m+', label: 'Super Ice Slide' },
        { value: '120m', label: 'Snowflake Wheel' },
      ],
    },
    attractionsSection: {
      eyebrow: 'Main Attractions',
      title: 'Monuments of frozen light.',
      subtitle:
        'Select any experience to view ideal visiting windows, approximate duration, and low-light photography guidance.',
      bestPrefix: 'Best:',
      items: {
        'imperial-ice-castles': {
          title: 'Imperial Ice Castles',
          category: 'Signature Landmark',
          shortDescription:
            'Monumental towers sculpted from Songhua River crystal ice, illuminated from within in shifting cyan and sapphire hues.',
          fullDescription:
            'Spanning towering multi-story silhouettes across the heart of the park, the Imperial Ice Castles showcase traditional and Gothic-inspired silhouettes rebuilt every winter entirely from translucent blocks harvested from the frozen Songhua River. After sunset, synchronized internal LED systems turn solid ice into luminous cathedrals of light.',
          duration: '60 – 90 min',
          bestTime: '16:45 – 19:30',
          highlights: [
            'Towers rising over 40 meters into the polar night sky',
            'Walk-through crystalline corridors and illuminated arches',
            'Wide courtyard reflections for grand architectural portraits',
          ],
          photoTip:
            'Frame low from the reflective plaza at dusk (16:30–17:00) so the deep indigo sky balances the glowing cyan facades.',
        },
        'super-ice-slide': {
          title: 'Super Ice Slide',
          category: 'Thrill Experience',
          shortDescription:
            'Carve down a sweeping half-kilometer track of mirror-smooth ice bathed in streaks of electric blue and cyan.',
          fullDescription:
            'The park’s signature adrenaline rush invites visitors to board padded sleds and glide down sculpted multi-lane ice chutes lit with vibrant kinetic LED ribbons. Expect crisp wind chill at speed and unforgettable panoramic views of the sparkling kingdom as you descend.',
          duration: '30 – 90 min (incl. queue)',
          bestTime: '15:30 or after 19:30',
          highlights: [
            'Multiple parallel chutes carved from solid river ice',
            'Protective gear and guided launch lanes for safe rides',
            'LED-lit curves create light-trail moments at night',
          ],
          photoTip:
            'Reserve your phone for the bottom viewing zone and secure it inside an inner jacket pocket before sliding.',
        },
        'midnight-illumination': {
          title: 'Illumination Show',
          category: 'Night Spectacle',
          shortDescription:
            'Choreographed beams sweep across soaring ice spires as drifting frost turns the subzero sky into liquid light.',
          fullDescription:
            'Once night falls across northern Heilongjiang, the main stage and central towers awaken with choreographed beams, ambient orchestral soundscapes, and projection mapping across frozen reliefs. Falling ice crystals in the air catch every pulse of light like suspended diamonds.',
          duration: '20 – 30 min per show',
          bestTime: '18:00 – 20:30',
          highlights: [
            'Synchronized architectural lighting across the central axis',
            'Open-air amphitheater acoustics with panoramic sightlines',
            'Rotating evening sets and cultural winter performances',
          ],
          photoTip:
            'Raise your ISO slightly and use burst mode to freeze drifting snow sparkles inside the cyan light beams.',
        },
        'snowflake-ferris-wheel': {
          title: 'Snowflake Ferris Wheel',
          category: 'Skyline View',
          shortDescription:
            'Rise smoothly inside heated panoramic cabins for a sweeping 360-degree view above Harbin’s glowing ice metropolis.',
          fullDescription:
            'Shaped like an illuminated crystalline snowflake rising 120 meters above Songbei District, the Ferris wheel offers the park’s most serene vantage point. Climate-controlled cabins let international travelers thaw their hands while gazing across the entire luminous landscape and distant city skyline.',
          duration: '25 – 35 min',
          bestTime: '17:00 – 19:00',
          highlights: [
            'Enclosed, gently warmed glass cabins with minimal glare',
            'Unobstructed bird’s-eye view of every castle and plaza',
            'Ideal recovery break between outdoor walking stretches',
          ],
          photoTip:
            'Hold your camera lens close to the cabin glass to eliminate interior reflections of your warm cabin lighting.',
        },
        'international-sculptures': {
          title: 'Ice Sculpture Gallery',
          category: 'Fine Art',
          shortDescription:
            'Delicate phoenixes, geometric arches, and mythic figures hand-carved by competing sculptors from around the world.',
          fullDescription:
            'Every season welcomes international carving teams who transform flawless Songhua River ice blocks into museum-grade translucent reliefs. Soft backlit illumination reveals delicate chisel marks, razor-thin ice feathers, and shimmering crystalline textures up close.',
          duration: '40 – 60 min',
          bestTime: '17:30 – 20:00',
          highlights: [
            'Works from artists across Asia, Europe, and the Americas',
            'Intimate close-up walkways ideal for detail photography',
            'Curated bilingual plaques noting each piece’s inspiration',
          ],
          photoTip:
            'Use portrait mode or a wide aperture from an oblique angle to highlight the glowing translucent ice edges.',
        },
        'glacial-lounges': {
          title: 'Warm-Up Pavilions & Ice Bars',
          category: 'Hospitality',
          shortDescription:
            'Recharge with steaming spiced ginger tea, local pastries, and heated architectural lounges between outdoor explorations.',
          fullDescription:
            'Exploring an open-air ice city is best paced in warm intervals. Scattered across the grounds are sculptural ice bars for novelty chilled drinks alongside heated glass pavilions serving hot coffee, ginger-date tea, and regional Northeastern comfort food.',
          duration: '20 – 40 min breaks',
          bestTime: 'Every 45 – 60 min',
          highlights: [
            'Heated indoor seating with charging corners and restrooms',
            'Signature hot ginger tea, candied hawthorn, and coffee',
            'Novelty ice-carved counters for atmospheric winter photos',
          ],
          photoTip:
            'Crack your camera bag slightly closed before stepping inside so warm air doesn’t instantly fog your cold lens.',
        },
      },
    },
    modal: {
      bestWindow: 'Best Window',
      duration: 'Typical Duration',
      avgTemp: 'Avg. Night Temp',
      highlights: 'Experience Highlights',
      photoTip: 'Photography Tip',
      closePreview: 'Close Preview',
      closeAria: 'Close attraction modal',
    },
    survivalGuide: {
      eyebrow: 'Subzero Survival Guide',
      titlePrefix: 'Prepared for',
      titleSuffix: 'Built to linger in wonder.',
      subtitle:
        'Extreme northern cold feels effortless when dressed correctly. Follow these three field-tested rules so your warmth, camera battery, and evening lighting align.',
      pillars: [
        {
          number: '01',
          icon: 'layers',
          title: 'The Three-Layer Armor',
          summary:
            'Trap dry body heat without restricting movement. Harbin’s crisp wind chill makes windproofing just as crucial as down insulation.',
          points: [
            'Base: Merino wool or synthetic thermal top & bottoms (avoid cotton).',
            'Mid: Thick fleece or packable 700+ fill down vest/jacket.',
            'Outer: Long windproof parka reaching past the hips with insulated hood.',
            'Extremities: Wool socks, insulated anti-slip boots, scarf, and touchscreen gloves.',
          ],
        },
        {
          number: '02',
          icon: 'battery',
          title: 'Protecting Gear & Batteries',
          summary:
            'Lithium batteries drain dramatically faster below subzero thresholds. Keep electronics warm against your body until the moment you shoot.',
          points: [
            'Store phones & spare camera batteries inside inner chest pockets near body heat.',
            'Attach air-activated heat packs to the back of your phone case (with a cloth buffer).',
            'Carry a 10,000–20,000 mAh power bank kept insulated inside your backpack.',
            'Seal cold cameras in a zip bag before entering heated pavilions to avoid condensation.',
          ],
        },
        {
          number: '03',
          icon: 'clock',
          title: 'Timing the Night Glow',
          summary:
            'Harbin’s northern latitude delivers early winter sunsets—giving you the rare gift of blue-hour skies and full illumination before dinner.',
          points: [
            'Arrive around 15:30 to walk layouts in soft Arctic daylight and beat peak gates.',
            'Catch the magic twilight shift at 16:15–16:45 when internal lights ignite.',
            'Pace yourself with 15-minute heated pavilion breaks every hour.',
            'Avoid staying purely stationary during peak wind gusts after 20:00.',
          ],
        },
      ],
      timelineTitle: 'Optimal Night-Light Window',
      timeline: [
        {
          time: '15:30',
          label: 'Arctic Arrival',
          detail: 'Soft late-afternoon sun illuminates raw crystal carvings & shorter entry lines.',
        },
        {
          time: '16:30',
          label: 'Ignition Blue Hour',
          detail: 'Thousands of internal LEDs awaken against a deep indigo winter sky.',
        },
        {
          time: '18:30',
          label: 'Full Neon Night',
          detail: 'Peak contrast, glowing reflections, and synchronized light shows across towers.',
        },
        {
          time: '21:30',
          label: 'Evening Finale',
          detail: 'Last atmospheric views before gates close for overnight maintenance.',
        },
      ],
      checklist: {
        eyebrow: 'Interactive Packing List',
        title: 'Are you ready for the frost?',
        packed: 'packed',
        reset: 'Reset',
        progressAria: 'Packing checklist completion',
        completeBanner:
          'All essentials checked — your luggage is officially ready for Harbin’s Arctic night.',
        items: [
          { id: 'thermal-base', category: 'Apparel', label: 'Merino wool thermal base layer (top & bottoms)' },
          { id: 'down-parka', category: 'Apparel', labelPrefix: 'Long windproof down parka (rated below ', labelSuffix: ')' },
          { id: 'boots-grip', category: 'Apparel', label: 'Insulated waterproof boots with anti-slip soles' },
          { id: 'gloves-hat', category: 'Apparel', label: 'Touchscreen gloves, windproof beanie & neck gaiter' },
          { id: 'heat-packs', category: 'Comfort', label: 'Adhesive toe & body warmers (carry 4–6 extras)' },
          { id: 'power-bank', category: 'Electronics', label: 'Insulated power bank + cold-resistant charging cable' },
          { id: 'zip-bag', category: 'Electronics', label: 'Zip-seal bag to prevent camera lens condensation' },
          { id: 'passport-pay', category: 'Essentials', label: 'Passport + Alipay / WeChat Pay linked to your card' },
        ],
      },
    },
    visitorInfo: {
      eyebrow: 'International Visitor Info',
      title: 'Effortless arrival for global travelers.',
      subtitle:
        'Essential logistics for navigating Songbei District, festival dates, passport entry, and cashless payments inside China’s winter capital.',
      blocks: [
        {
          id: 'transport',
          icon: 'train',
          eyebrow: 'Getting There',
          title: 'Seamless City & Airport Access',
          items: [
            {
              label: 'Harbin Metro Line 2',
              detail: 'Exit directly at “Ice and Snow World” station — fastest, warmest route (~15 min from Central Street).',
            },
            {
              label: 'From Airport (HRB)',
              detail: 'Harbin Taiping International Airport sits ~45–55 min away via airport shuttle or ride-hailing (DiDi).',
            },
            {
              label: 'Taxi & DiDi App',
              detail: 'Save the Chinese name “哈尔滨冰雪大世界” on your phone for effortless driver directions.',
            },
          ],
        },
        {
          id: 'season',
          icon: 'calendar',
          eyebrow: 'Festival Season',
          title: 'When to Plan Your Escape',
          items: [
            {
              label: 'Peak Window',
              detail: 'Late December through late February, depending on natural Songhua River ice stability.',
            },
            {
              label: 'Typical Opening Hours',
              detail: '11:00 – 21:30 daily; full LED illumination typically begins around 16:30.',
            },
            {
              label: 'Recommended Stay',
              detail: 'Allow 4 – 5 unhurried hours inside the park, plus warm-up breaks for photography.',
            },
          ],
        },
        {
          id: 'tickets',
          icon: 'ticket',
          eyebrow: 'Tickets & Essentials',
          title: 'International Traveler Tips',
          items: [
            {
              label: 'Reference Admission',
              detail: 'Standard adult tickets typically start around ¥328 CNY (~$45 USD); VIP passes vary seasonally.',
            },
            {
              label: 'Passport Booking',
              detail: 'International guests can purchase tickets using a valid passport via official mini-programs or travel desks.',
            },
            {
              label: 'Payments & Services',
              detail: 'Link international Visa/Mastercard to Alipay or WeChat Pay before arrival. Heated lockers & clinics sit onsite.',
            },
          ],
        },
      ],
      noteLabel: 'Traveler note:',
      noteText:
        'Opening dates, illumination schedules, and admission prices shift slightly each winter depending on weather and ice conditions. Confirm final schedules via official park channels prior to departure.',
    },
    cta: {
      eyebrow: 'Your Arctic Chapter Awaits',
      titlePrefix: 'Ready to step inside the',
      titleAccent: 'frozen kingdom?',
      subtitle:
        'Harbin Ice & Snow World exists for roughly two fleeting months each year before melting back into the Songhua River. Dress warm, charge your lens, and arrive before dusk.',
      primary: 'Explore Attractions',
      secondary: 'Review Checklist',
    },
    footer: {
      tagline:
        'An editorial international guide celebrating the ice architecture, polar night illumination, and winter hospitality of Harbin Ice & Snow World.',
      explore: 'Explore',
      coordinates: 'Coordinates',
      location: 'Songbei District, Harbin',
      seasonLabel: 'Season:',
      seasonWindow: 'Late Dec — Late Feb',
      copyright: 'Harbin Winter Wonders. Independent travel showcase.',
      disclaimer:
        'Heilongjiang Province, China · Temperatures & schedules reflect typical winter conditions.',
    },
  },

  ID: {
    metaTitle: 'Harbin Winter Wonders — Panduan Harbin Ice & Snow World',
    brandSecondary: 'Winter Wonders',
    nav: {
      attractions: 'Atraksi',
      survivalGuide: 'Panduan Suhu',
      visitorInfo: 'Info Turis',
      planVisit: 'Rencanakan',
      planYourVisit: 'Rencanakan Kunjungan',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      temperatureLabel: 'Satuan Suhu',
      languageLabel: 'Bahasa',
      themeLabel: 'Tampilan',
      darkMode: 'Gelap',
      lightMode: 'Terang',
      switchToLight: 'Beralih ke mode terang',
      switchToDark: 'Beralih ke mode gelap',
      primaryAria: 'Navigasi utama',
      mobileAria: 'Navigasi mobile',
      tempUnitAria: 'Satuan suhu',
    },
    hero: {
      feelsLike: 'Terasa seperti',
      condition: 'Malam Musim Dingin Tipikal',
      switchTo: 'Ubah ke',
      headlineLine1: 'Terpahat dari Es.',
      headlineLine2: 'Berkilau di Malam Hari.',
      subheadline:
        'Masuki kerajaan musim dingin termegah di dunia. Dipahat baru setiap musim dari kristal Sungai Songhua, Harbin Ice & Snow World mengubah malam Arktik yang membeku menjadi simfoni arsitektur es dan cahaya neon yang tak terlupakan.',
      primaryCta: 'Jelajahi Atraksi',
      secondaryCta: 'Panduan Bertahan Suhu',
      scroll: 'Gulir',
      scrollAria: 'Gulir ke atraksi utama',
      heroImgAlt:
        'Kastil es monumental Harbin Ice & Snow World yang menyala biru es dan cyan di malam hari',
      stats: [
        { value: '1M m²', label: 'Luas Taman' },
        { value: '250k m³', label: 'Es Sungai Songhua' },
        { value: '500m+', label: 'Super Ice Slide' },
        { value: '120m', label: 'Bianglala Keping Salju' },
      ],
    },
    attractionsSection: {
      eyebrow: 'Atraksi Utama',
      title: 'Monumen cahaya yang membeku.',
      subtitle:
        'Pilih atraksi mana pun untuk melihat waktu terbaik berkunjung, estimasi durasi, dan panduan fotografi cahaya rendah.',
      bestPrefix: 'Terbaik:',
      items: {
        'imperial-ice-castles': {
          title: 'Kastil Es Imperial',
          category: 'Ikon Utama',
          shortDescription:
            'Menara monumental dari es kristal Sungai Songhua yang memancarkan cahaya cyan dan safir dari bagian dalam.',
          fullDescription:
            'Menjulang megah di pusat taman, Kastil Es Imperial menampilkan siluet bergaya klasik dan Gotik yang dibangun ulang setiap musim dingin dari balok es transparan Sungai Songhua. Saat matahari terbenam, lampu LED internal terpadu mengubah es padat menjadi katedral cahaya yang memukau.',
          duration: '60 – 90 mnt',
          bestTime: '16:45 – 19:30',
          highlights: [
            'Menara menjulang lebih dari 40 meter ke langit malam kutub',
            'Koridor kristal dan lengkungan es bercahaya yang bisa dilalui',
            'Pantulan halaman luas untuk foto arsitektur dramatis',
          ],
          photoTip:
            'Ambil sudut rendah dari plaza reflektif saat senja (16:30–17:00) agar langit biru tua menyeimbangkan kilau cyan kastil.',
        },
        'super-ice-slide': {
          title: 'Super Ice Slide',
          category: 'Wahana Adrenalin',
          shortDescription:
            'Meluncur di lintasan es sepanjang setengah kilometer yang mulus dengan kilauan pita LED biru elektrik dan cyan.',
          fullDescription:
            'Wahana paling populer ini mengajak pengunjung meluncur menggunakan seluncuran empuk di jalur es berlajur banyak yang diterangi cahaya LED dinamis. Rasakan hembusan angin dingin yang kencang dan panorama berkilau saat meluncur turun.',
          duration: '30 – 90 mnt (termasuk antre)',
          bestTime: '15:30 atau setelah 19:30',
          highlights: [
            'Banyak jalur paralel yang dipahat dari es sungai padat',
            'Perlengkapan pelindung dan jalur peluncuran terarah',
            'Tikungan bercahaya LED menghasilkan efek jejak cahaya malam',
          ],
          photoTip:
            'Simpan ponsel di saku dalam jaket saat meluncur, dan foto dari area pandang bagian bawah.',
        },
        'midnight-illumination': {
          title: 'Pertunjukan Iluminasi',
          category: 'Spektakel Malam',
          shortDescription:
            'Sorotan cahaya terkoreografi menyapu puncak menara es sementara kristal salju mengubah langit menjadi lautan cahaya.',
          fullDescription:
            'Saat malam tiba di Heilongjiang utara, panggung utama dan menara pusat hidup dengan sorotan lampu terkoreografi, musik orkestra ambien, dan proyeksi cahaya pada relief es. Partikel salju halus memantulkan setiap denyut cahaya bagai berlian melayang.',
          duration: '20 – 30 mnt per sesi',
          bestTime: '18:00 – 20:30',
          highlights: [
            'Tata cahaya arsitektural tersinkronisasi di poros utama taman',
            'Panggung terbuka dengan sudut pandang panorama luas',
            'Sesi pertunjukan malam bergantian bertema budaya musim dingin',
          ],
          photoTip:
            'Naikkan ISO sedikit dan gunakan mode burst untuk menangkap kilau kristal salju di dalam sorotan sinar cyan.',
        },
        'snowflake-ferris-wheel': {
          title: 'Bianglala Keping Salju',
          category: 'Panorama Langit',
          shortDescription:
            'Naik dengan nyaman di kabin panorama berpemanas untuk menikmati pemandangan 360 derajat kota es Harbin.',
          fullDescription:
            'Berbentuk keping salju kristal setinggi 120 meter di Distrik Songbei, bianglala ini menghadirkan sudut pandang paling tenang. Kabin berpemanas memungkinkan wisatawan menghangatkan tangan sambil mengagumi seluruh lautan cahaya taman dan cakrawala kota.',
          duration: '25 – 35 mnt',
          bestTime: '17:00 – 19:00',
          highlights: [
            'Kabin kaca tertutup dan hangat dengan minim pantulan',
            'Pemandangan bebas hambatan ke seluruh kastil dan plaza',
            'Jeda istirahat ideal di sela perjalanan jalan kaki luar ruang',
          ],
          photoTip:
            'Dekatkan lensa kamera ke kaca kabin untuk mengurangi pantulan lampu bagian dalam kabin.',
        },
        'international-sculptures': {
          title: 'Galeri Ukiran Es',
          category: 'Seni Halus',
          shortDescription:
            'Patung phoenix halus, lengkungan geometris, dan figur mitologis hasil pahatan seniman dunia.',
          fullDescription:
            'Setiap musim menghadirkan tim pematung internasional yang menyulap balok es Sungai Songhua menjadi karya seni tembus pandang setara museum. Cahaya lembut dari belakang menonjolkan detail pahatan, bulu es tipis, dan tekstur kristal dari jarak dekat.',
          duration: '40 – 60 mnt',
          bestTime: '17:30 – 20:00',
          highlights: [
            'Karya seniman dari Asia, Eropa, dan Amerika',
            'Jalur jalan kaki dekat untuk fotografi detail artistik',
            'Papan informasi dwibahasa mengenai inspirasi setiap karya',
          ],
          photoTip:
            'Gunakan mode potret atau bukaan lebar dari sudut miring untuk menonjolkan tepian es yang tembus cahaya.',
        },
        'glacial-lounges': {
          title: 'Paviliun Hangat & Bar Es',
          category: 'Hospitalitas',
          shortDescription:
            'Pulihkan tenaga dengan teh jahe hangat, camilan lokal, dan lounge berpemanas di sela eksplorasi luar ruang.',
          fullDescription:
            'Menjelajahi kota es terbuka paling nyaman dilakukan dalam interval hangat. Di seluruh taman tersedia bar es unik serta paviliun kaca berpemanas yang menyajikan kopi panas, teh jahe kurma, dan hidangan hangat khas Timur Laut Tiongkok.',
          duration: 'Istirahat 20 – 40 mnt',
          bestTime: 'Setiap 45 – 60 mnt',
          highlights: [
            'Ruang duduk berpemanas lengkap dengan colokan dan toilet',
            'Teh jahe panas khas, buah hawthorn karamel, dan kopi',
            'Konter es artistik untuk foto atmosfer musim dingin',
          ],
          photoTip:
            'Simpan kamera di dalam tas tertutup sesaat sebelum masuk ruangan hangat agar lensa tidak langsung berembun.',
        },
      },
    },
    modal: {
      bestWindow: 'Waktu Terbaik',
      duration: 'Estimasi Durasi',
      avgTemp: 'Rata-rata Suhu Malam',
      highlights: 'Sorotan Pengalaman',
      photoTip: 'Tips Fotografi',
      closePreview: 'Tutup Pratinjau',
      closeAria: 'Tutup detail atraksi',
    },
    survivalGuide: {
      eyebrow: 'Panduan Bertahan Suhu Ekstrem',
      titlePrefix: 'Siap menghadapi',
      titleSuffix: 'Tetap nyaman menikmati keajaiban.',
      subtitle:
        'Udara kutub terasa jauh lebih ramah saat berpakaian dengan tepat. Ikuti tiga aturan teruji ini agar tubuh tetap hangat, baterai awet, dan pencahayaan malam sempurna.',
      pillars: [
        {
          number: '01',
          icon: 'layers',
          title: 'Sistem Tiga Lapisan',
          summary:
            'Perangkap panas tubuh kering tanpa membatasi gerak. Angin tajam Harbin membuat lapisan penahan angin sama pentingnya dengan jaket down.',
          points: [
            'Lapisan dasar: Atasan & bawahan termal wol merino atau sintetis (hindari katun).',
            'Lapisan tengah: Fleece tebal atau jaket/rompi down 700+ fill.',
            'Lapisan luar: Parka panjang tahan angin hingga melewati pinggul dengan tudung tebal.',
            'Ekstremitas: Kaus kaki wol, sepatu bot anti-selip, syal, dan sarung tangan layar sentuh.',
          ],
        },
        {
          number: '02',
          icon: 'battery',
          title: 'Menjaga Gadget & Baterai',
          summary:
            'Baterai litium turun drastis di suhu bawah nol. Simpan perangkat dekat tubuh sampai saat Anda benar-benar memotret.',
          points: [
            'Simpan ponsel & baterai cadangan kamera di saku dalam dada agar tetap hangat.',
            'Tempelkan heat pack di balik casing ponsel (lapisi kain tipis agar tidak terlalu panas).',
            'Bawa power bank 10.000–20.000 mAh di dalam tas berinsulasi.',
            'Masukkan kamera dingin ke plastik zip-seal sebelum masuk ruang hangat agar tidak berembun.',
          ],
        },
        {
          number: '03',
          icon: 'clock',
          title: 'Waktu Terbaik Lampu Malam',
          summary:
            'Posisi lintang utara Harbin membuat matahari terbenam lebih awal—Anda bisa menikmati senja biru dan lampu penuh sebelum makan malam.',
          points: [
            'Datang sekitar pukul 15:30 untuk melihat tata letak saat terang dan antre lebih pendek.',
            'Tangkap transisi senja magis pukul 16:15–16:45 saat lampu internal mulai menyala.',
            'Ambil jeda 15 menit di paviliun hangat setiap satu jam sekali.',
            'Hindari berdiri diam terlalu lama saat hembusan angin memuncak setelah pukul 20:00.',
          ],
        },
      ],
      timelineTitle: 'Jendela Optimal Lampu Malam',
      timeline: [
        {
          time: '15:30',
          label: 'Kedatangan Arktik',
          detail: 'Sinar sore lembut menyinari ukiran es jernih dengan antrean gerbang lebih singkat.',
        },
        {
          time: '16:30',
          label: 'Blue Hour Menyala',
          detail: 'Ribuan LED internal mulai hidup berpadu dengan langit biru tua musim dingin.',
        },
        {
          time: '18:30',
          label: 'Puncak Neon Malam',
          detail: 'Kontras maksimal, pantulan es memukau, dan pertunjukan cahaya tersinkronisasi.',
        },
        {
          time: '21:30',
          label: 'Penutupan Malam',
          detail: 'Momen atmosfer terakhir sebelum gerbang ditutup untuk perawatan es.',
        },
      ],
      checklist: {
        eyebrow: 'Checklist Persiapan Interaktif',
        title: 'Sudah siap menghadapi dingin ekstrem?',
        packed: 'siap',
        reset: 'Ulangi',
        progressAria: 'Progres checklist persiapan',
        completeBanner:
          'Semua kebutuhan sudah tercentang — koper Anda resmi siap untuk malam Arktik Harbin.',
        items: [
          { id: 'thermal-base', category: 'Pakaian', label: 'Base layer termal wol merino (atasan & bawahan)' },
          { id: 'down-parka', category: 'Pakaian', labelPrefix: 'Parka down panjang tahan angin (tahan di bawah ', labelSuffix: ')' },
          { id: 'boots-grip', category: 'Pakaian', label: 'Sepatu bot tahan air berinsulasi dengan sol anti-selip' },
          { id: 'gloves-hat', category: 'Pakaian', label: 'Sarung tangan layar sentuh, kupluk tebal & neck gaiter' },
          { id: 'heat-packs', category: 'Kenyamanan', label: 'Heat pack tempel untuk kaki & tubuh (bawa 4–6 cadangan)' },
          { id: 'power-bank', category: 'Elektronik', label: 'Power bank terinsulasi + kabel tahan suhu dingin' },
          { id: 'zip-bag', category: 'Elektronik', label: 'Kantong zip-seal anti-embun untuk kamera & lensa' },
          { id: 'passport-pay', category: 'Dokumen', label: 'Paspor + Alipay / WeChat Pay terhubung ke kartu Anda' },
        ],
      },
    },
    visitorInfo: {
      eyebrow: 'Info Wisatawan Internasional',
      title: 'Akses praktis bagi pelancong global.',
      subtitle:
        'Panduan logistik menuju Distrik Songbei, musim festival, masuk dengan paspor, dan pembayaran nontunai di ibu kota musim dingin Tiongkok.',
      blocks: [
        {
          id: 'transport',
          icon: 'train',
          eyebrow: 'Akses Lokasi',
          title: 'Rute Mudah dari Kota & Bandara',
          items: [
            {
              label: 'Harbin Metro Jalur 2',
              detail: 'Turun langsung di stasiun “Ice and Snow World” — rute tercepat dan terhangat (~15 mnt dari Central Street).',
            },
            {
              label: 'Dari Bandara (HRB)',
              detail: 'Bandara Internasional Harbin Taiping berjarak ~45–55 menit via shuttle bandara atau DiDi.',
            },
            {
              label: 'Taksi & Aplikasi DiDi',
              detail: 'Simpan nama Mandarin “哈尔滨冰雪大世界” di ponsel agar mudah ditunjukkan ke pengemudi.',
            },
          ],
        },
        {
          id: 'season',
          icon: 'calendar',
          eyebrow: 'Musim Festival',
          title: 'Kapan Waktu Terbaik Datang',
          items: [
            {
              label: 'Periode Puncak',
              detail: 'Akhir Desember hingga akhir Februari, menyesuaikan kestabilan es alami Sungai Songhua.',
            },
            {
              label: 'Jam Operasional Tipikal',
              detail: '11:00 – 21:30 setiap hari; lampu LED penuh biasanya menyala mulai sekitar 16:30.',
            },
            {
              label: 'Durasi yang Disarankan',
              detail: 'Luangkan 4 – 5 jam santai di dalam taman, termasuk jeda hangat dan sesi fotografi.',
            },
          ],
        },
        {
          id: 'tickets',
          icon: 'ticket',
          eyebrow: 'Tiket & Praktis',
          title: 'Tips Wisatawan Asing',
          items: [
            {
              label: 'Estimasi Harga Tiket',
              detail: 'Tiket dewasa standar umumnya mulai ¥328 CNY (~$45 USD); paket VIP berbeda tiap musim.',
            },
            {
              label: 'Pemesanan dengan Paspor',
              detail: 'Tamu internasional dapat membeli tiket memakai paspor resmi melalui mini-program atau agen resmi.',
            },
            {
              label: 'Pembayaran & Fasilitas',
              detail: 'Hubungkan kartu Visa/Mastercard ke Alipay atau WeChat Pay sebelum tiba. Loker hangat & klinik tersedia.',
            },
          ],
        },
      ],
      noteLabel: 'Catatan pelancong:',
      noteText:
        'Tanggal pembukaan, jadwal lampu, dan harga tiket dapat berubah tipis setiap musim dingin tergantung kondisi cuaca dan ketebalan es. Pastikan jadwal akhir lewat kanal resmi taman sebelum berangkat.',
    },
    cta: {
      eyebrow: 'Petualangan Arktik Menanti',
      titlePrefix: 'Siap melangkah ke dalam',
      titleAccent: 'kerajaan beku ini?',
      subtitle:
        'Harbin Ice & Snow World hanya hadir sekitar dua bulan setiap tahun sebelum kembali mencair ke Sungai Songhua. Kenakan pakaian hangat, siapkan kamera, dan datanglah sebelum senja.',
      primary: 'Jelajahi Atraksi',
      secondary: 'Cek Checklist',
    },
    footer: {
      tagline:
        'Panduan editorial internasional yang merayakan arsitektur es, iluminasi malam kutub, dan kehangatan Harbin Ice & Snow World.',
      explore: 'Jelajahi',
      coordinates: 'Koordinat',
      location: 'Distrik Songbei, Harbin',
      seasonLabel: 'Musim:',
      seasonWindow: 'Akhir Des — Akhir Feb',
      copyright: 'Harbin Winter Wonders. Panduan wisata independen.',
      disclaimer:
        'Provinsi Heilongjiang, Tiongkok · Suhu & jadwal menggambarkan kondisi musim dingin tipikal.',
    },
  },

  ZH: {
    metaTitle: 'Harbin Winter Wonders — 哈尔滨冰雪大世界国际导览',
    brandSecondary: 'Winter Wonders',
    nav: {
      attractions: '核心景点',
      survivalGuide: '御寒指南',
      visitorInfo: '游客信息',
      planVisit: '规划行程',
      planYourVisit: '规划您的旅程',
      openMenu: '打开菜单',
      closeMenu: '关闭菜单',
      temperatureLabel: '温度单位',
      languageLabel: '语言',
      themeLabel: '外观主题',
      darkMode: '深色',
      lightMode: '浅色',
      switchToLight: '切换至浅色模式',
      switchToDark: '切换至深色模式',
      primaryAria: '主导航',
      mobileAria: '移动端导航',
      tempUnitAria: '温度单位',
    },
    hero: {
      feelsLike: '体感温度',
      condition: '典型冬夜气候',
      switchTo: '切换至',
      headlineLine1: '冰雕玉砌。',
      headlineLine2: '夜色流光。',
      subheadline:
        '步入全球规模宏大的冰雪奇境。每年冬季取材于松花江晶莹冰块全新雕琢，哈尔滨冰雪大世界将极寒之夜化作一场令世界惊叹的玻璃建筑与霓虹光影交响诗。',
      primaryCta: '探索核心景点',
      secondaryCta: '极寒御寒指南',
      scroll: '向下滚动',
      scrollAria: '滚动至核心景点',
      heroImgAlt: '夜间泛着冰蓝与青色光芒的哈尔滨冰雪大世界宏伟冰城堡',
      stats: [
        { value: '100万 m²', label: '园区占地' },
        { value: '25万 m³', label: '松花江天然冰' },
        { value: '500m+', label: '超级冰滑梯' },
        { value: '120m', label: '雪花摩天轮' },
      ],
    },
    attractionsSection: {
      eyebrow: '核心景点',
      title: '凝结光影的冰雪地标。',
      subtitle: '点击任意景点查看最佳游览时段、预计耗时以及夜景低光拍摄建议。',
      bestPrefix: '最佳时段：',
      items: {
        'imperial-ice-castles': {
          title: '主塔冰雪城堡',
          category: '标志性地标',
          shortDescription: '由松花江晶莹冰块砌成的宏伟冰塔群，内透青蓝与宝石蓝光影。',
          fullDescription:
            '巍然矗立于园区中心的主塔冰雪城堡融合东方美学与哥特式线条，每年冬季皆由松花江天然冰块重新建造。日落后，同步内透式LED系统将整座冰城化为流光溢彩的晶莹殿堂。',
          duration: '60 – 90 分钟',
          bestTime: '16:45 – 19:30',
          highlights: [
            '主塔拔地而起超过40米，直指北国深邃夜空',
            '可步入穿梭的晶莹冰廊与璀璨拱门',
            '开阔的冰面广场倒影，成就震撼建筑大片',
          ],
          photoTip: '推荐在蓝调时刻（16:30–17:00）从冰面低角度仰拍，让深邃夜空与青色冰墙形成高级层次。',
        },
        'super-ice-slide': {
          title: '超级冰滑梯',
          category: '人气刺激体验',
          shortDescription: '沿逾五百米长的镜面冰道飞驰而下，两旁流淌电光蓝与青色光带。',
          fullDescription:
            '园区最具人气的肾上腺素项目，游客乘坐加厚滑板沿多条冰雕滑道疾驰而下。动态LED灯带映亮曲线冰墙，带来极速寒风与饱览全园璀璨灯海的双重体验。',
          duration: '30 – 90 分钟（含排队）',
          bestTime: '15:30 或 19:30 后',
          highlights: [
            '多条并行天然江冰滑道，流畅顺滑',
            '配备防护装备与专业引导起滑通道',
            '夜间LED曲线灯带打造震撼光轨效果',
          ],
          photoTip: '滑行前请将手机妥善放入内侧口袋，下滑结束后再于出口观景台拍摄。',
        },
        'midnight-illumination': {
          title: '梦幻光影秀',
          category: '夜间视觉盛宴',
          shortDescription: '编排精准的光束掠过高耸冰尖，飘落的冰晶在夜空中化作流动星光。',
          fullDescription:
            '夜幕降临后，主舞台与中央塔群随光影与交响音乐同步苏醒。建筑投影映照冰雕浮雕，严寒空气中漂浮的细碎冰晶折射出钻石般的璀璨微光。',
          duration: '每场 20 – 30 分钟',
          bestTime: '18:00 – 20:30',
          highlights: [
            '横跨园区中轴线的联动建筑级灯光秀',
            '开阔露天观演区，全景视野无遮挡',
            '多场次轮换呈现北国冰雪文化演出',
          ],
          photoTip: '适当提高ISO并使用连拍模式，定格青色光束中飘散的晶莹雪粒。',
        },
        'snowflake-ferris-wheel': {
          title: '雪花摩天轮',
          category: '高空全景视野',
          shortDescription: '乘坐恒温全景轿厢徐徐升空，360度俯瞰璀璨的哈尔滨冰雪都市。',
          fullDescription:
            '高120米的雪花造型摩天轮耸立于松北新区之上，是全园最宁静的观景制高点。恒温玻璃轿厢让国际旅客温暖双手，同时将整座流光冰城与远处城市天际线尽收眼底。',
          duration: '25 – 35 分钟',
          bestTime: '17:00 – 19:00',
          highlights: [
            '全封闭温和采暖玻璃轿厢，减少反光干扰',
            '高空无遮挡俯瞰城堡群与中轴广场',
            '户外漫步间隙最舒适的回暖休憩体验',
          ],
          photoTip: '拍摄时将镜头尽量贴近轿厢玻璃，即可有效避免内部暖光反光。',
        },
        'international-sculptures': {
          title: '国际冰雕艺术展',
          category: '精致冰雕艺术',
          shortDescription: '来自全球雕刻大师巧手打造的冰凤凰、几何拱门与神话群雕。',
          fullDescription:
            '每年汇聚来自世界各地的冰雕团队，将纯净无瑕的松花江冰块化为博物馆级半透明艺术品。柔和背光勾勒出精细凿痕、羽翼肌理与冰晶光泽。',
          duration: '40 – 60 分钟',
          bestTime: '17:30 – 20:00',
          highlights: [
            '汇集亚洲、欧洲与美洲雕刻大师参赛佳作',
            '近距离观展步道，极适合细节微距摄影',
            '配备双语展牌介绍每件作品的创作灵感',
          ],
          photoTip: '从侧逆光角度开启人像模式或大光圈，凸显半透明冰缘的通透发光感。',
        },
        'glacial-lounges': {
          title: '暖心驿站与冰吧',
          category: '温暖休憩空间',
          shortDescription: '在户外探索间隙享用热姜茶、东北点心与恒温玻璃休憩大厅。',
          fullDescription:
            '在极寒露天冰城中游览，合理穿插回暖休息最为惬意。园区多处设有特色冰吧与采暖玻璃休息馆，提供热咖啡、姜枣茶与地道东北热食。',
          duration: '每次休憩 20 – 40 分钟',
          bestTime: '每 45 – 60 分钟一次',
          highlights: [
            '室内采暖座位区，配备充电接口与洗手间',
            '招牌热姜茶、冰糖葫芦与现磨热咖啡',
            '造型别致的冰雕吧台，氛围感十足',
          ],
          photoTip: '步入温暖室内前先将相机放入拉链包内缓冲温度，避免镜头瞬间起雾。',
        },
      },
    },
    modal: {
      bestWindow: '最佳时段',
      duration: '预计耗时',
      avgTemp: '夜间均温',
      highlights: '体验亮点',
      photoTip: '摄影贴士',
      closePreview: '关闭预览',
      closeAria: '关闭景点详情弹窗',
    },
    survivalGuide: {
      eyebrow: '极寒御寒指南',
      titlePrefix: '从容应对',
      titleSuffix: '尽情沉醉于冰雪奇境。',
      subtitle: '只要穿搭科学，北国极寒其实轻松惬意。牢记以下三条实战法则，让体温、电量与夜色完美同步。',
      pillars: [
        {
          number: '01',
          icon: 'layers',
          title: '三层御寒穿搭法',
          summary: '锁住干燥体表热量且不束缚活动。哈尔滨干冷多风，防风与羽绒保暖同等关键。',
          points: [
            '贴身层：美利奴羊毛或速干保暖内衣（切忌纯棉）。',
            '保暖层：厚抓绒衣或 700+ 蓬松度羽绒马甲/内胆。',
            '外防层：过臀长款防风羽绒服，配加厚防风帽。',
            '末梢防护：羊毛袜、加绒防滑雪地靴、围巾与触屏手套。',
          ],
        },
        {
          number: '02',
          icon: 'battery',
          title: '电子设备与电池保温',
          summary: '锂电池在零下低温会加速掉电，拍摄间隙务必将设备贴身保暖。',
          points: [
            '将手机与备用相机电池存放在贴近胸口的内袋中。',
            '在手机壳背面隔一层薄布贴上暖宝宝以延缓掉电。',
            '随身携带 10,000–20,000 mAh 充电宝并置于包内保温。',
            '进入室内前先用密封袋装好低温相机，防止凝结水雾。',
          ],
        },
        {
          number: '03',
          icon: 'clock',
          title: '把握亮灯黄金时刻',
          summary: '哈尔滨高纬度冬季日落极早，晚餐前即可同时拥抱蓝调黄昏与全园灯光。',
          points: [
            '建议 15:30 左右入园，趁日间光线熟悉动线并避开高峰排队。',
            '在 16:15–16:45 捕捉全园灯光渐次点亮的梦幻蓝调时刻。',
            '每游览一小时进入暖屋休息约 15 分钟恢复体温。',
            '20:00 后阵风渐冷，尽量保持轻快走动而非长时间原地伫立。',
          ],
        },
      ],
      timelineTitle: '夜景亮灯黄金时间轴',
      timeline: [
        {
          time: '15:30',
          label: '北国入园',
          detail: '柔和午后斜阳映照晶莹冰体，入园排队相对轻松。',
        },
        {
          time: '16:30',
          label: '蓝调亮灯',
          detail: '数千组内透LED灯光在深蓝暮色中渐次苏醒。',
        },
        {
          time: '18:30',
          label: '霓虹巅峰',
          detail: '全园明暗对比最佳，冰面反射与联动光影秀精彩绽放。',
        },
        {
          time: '21:30',
          label: '夜场收官',
          detail: '闭园维护前最后沉浸式欣赏静谧冰雪王国。',
        },
      ],
      checklist: {
        eyebrow: '交互式行前清单',
        title: '您的御寒装备都备齐了吗？',
        packed: '已备',
        reset: '重置',
        progressAria: '行前清单完成进度',
        completeBanner: '所有必备物资已勾选完毕——您的行李已为哈尔滨极寒之夜做好准备。',
        items: [
          { id: 'thermal-base', category: '服饰', label: '美利奴羊毛保暖内衣（上装与下装）' },
          { id: 'down-parka', category: '服饰', labelPrefix: '长款防风羽绒服（耐寒低于 ', labelSuffix: '）' },
          { id: 'boots-grip', category: '服饰', label: '加绒防水防滑雪地靴' },
          { id: 'gloves-hat', category: '服饰', label: '触屏手套、防风毛线帽与抓绒围脖' },
          { id: 'heat-packs', category: '舒适', label: '暖足贴与暖身贴（多备 4–6 片）' },
          { id: 'power-bank', category: '电子', label: '保温充电宝 + 耐低温充电线' },
          { id: 'zip-bag', category: '电子', label: '相机防雾密封拉链袋' },
          { id: 'passport-pay', category: '证件', label: '护照 + 已绑定银行卡的支付宝 / 微信支付' },
        ],
      },
    },
    visitorInfo: {
      eyebrow: '国际游客实用信息',
      title: '畅行无忧的冰城抵达指南。',
      subtitle: '为您整理前往松北新区、冰雪季日程、护照购票与无现金支付的核心实用信息。',
      blocks: [
        {
          id: 'transport',
          icon: 'train',
          eyebrow: '交通抵达',
          title: '城市地铁与机场直达',
          items: [
            {
              label: '哈尔滨地铁 2 号线',
              detail: '直达“冰雪大世界站”，最快捷温暖的路线（距中央大街约 15 分钟）。',
            },
            {
              label: '自太平机场（HRB）',
              detail: '距离哈尔滨太平国际机场约 45–55 分钟车程，可选机场巴士或网约车（滴滴）。',
            },
            {
              label: '出租车与滴滴出行',
              detail: '建议在手机保存中文地名“哈尔滨冰雪大世界”，方便与司机沟通。',
            },
          ],
        },
        {
          id: 'season',
          icon: 'calendar',
          eyebrow: '冰雪季节',
          title: '最佳出行窗口',
          items: [
            {
              label: '开放季',
              detail: '通常为每年 12 月下旬至次年 2 月下旬，视松花江冰层稳固度而定。',
            },
            {
              label: '参考营业时间',
              detail: '每日 11:00 – 21:30；全园主灯光一般在 16:30 左右全面开启。',
            },
            {
              label: '建议游玩时长',
              detail: '预留 4 – 5 小时从容漫步，并包含室内回暖休息与拍照时间。',
            },
          ],
        },
        {
          id: 'tickets',
          icon: 'ticket',
          eyebrow: '票务与服务',
          title: '国际旅客贴士',
          items: [
            {
              label: '参考票价',
              detail: '成人标准票参考价约 ¥328 人民币（约 $45 美元）；VIP 套票随季节调整。',
            },
            {
              label: '护照购票入园',
              detail: '国际游客可持有效护照通过官方小程序或指定旅游服务窗口预约购票。',
            },
            {
              label: '支付与园内设施',
              detail: '建议提前在支付宝或微信绑定 Visa/Mastercard 国际卡；园内配有恒温储物柜与医疗站。',
            },
          ],
        },
      ],
      noteLabel: '温馨提示：',
      noteText: '开闭园日期、亮灯时刻与门票价格每年冬季会随天气与冰情微调，出发前请以园区官方发布为准。',
    },
    cta: {
      eyebrow: '极境冬日由此开启',
      titlePrefix: '准备好步入这座',
      titleAccent: '冰封王国了吗？',
      subtitle: '哈尔滨冰雪大世界每年仅绽放短短两个月，随后便消融回归松花江。穿暖行装、备足电量，在黄昏前赴这场浪漫之约。',
      primary: '探索核心景点',
      secondary: '检查行前清单',
    },
    footer: {
      tagline: '面向全球旅客的精选导览，致敬哈尔滨冰雪大世界的晶莹冰建筑、极夜灯光与北国待客之道。',
      explore: '探索导航',
      coordinates: '地理坐标',
      location: '哈尔滨市松北区',
      seasonLabel: '冰雪季：',
      seasonWindow: '12月下旬 — 2月下旬',
      copyright: 'Harbin Winter Wonders. 独立旅行展示指南。',
      disclaimer: '中国黑龙江省 · 气温与时刻表基于典型冬季气候数据。',
    },
  },

  JA: {
    metaTitle: 'Harbin Winter Wonders — ハルビン氷雪大世界ガイド',
    brandSecondary: 'Winter Wonders',
    nav: {
      attractions: '見どころ',
      survivalGuide: '防寒ガイド',
      visitorInfo: '訪問情報',
      planVisit: '訪問計画',
      planYourVisit: '旅を計画する',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      temperatureLabel: '温度表示',
      languageLabel: '言語',
      themeLabel: 'テーマ',
      darkMode: 'ダーク',
      lightMode: 'ライト',
      switchToLight: 'ライトモードへ切替',
      switchToDark: 'ダークモードへ切替',
      primaryAria: 'メインナビゲーション',
      mobileAria: 'モバイルナビゲーション',
      tempUnitAria: '温度単位',
    },
    hero: {
      feelsLike: '体感温度',
      condition: '典型的な冬の夜',
      switchTo: '切替:',
      headlineLine1: '氷が刻み、',
      headlineLine2: '夜が照らす。',
      subheadline:
        '世界最大級の冬の王国へ。毎冬、松花江の透き通る氷から新たに築かれるハルビン氷雪大世界は、氷点下の夜を幻想的な氷の建築とネオン光の交響曲へと変えます。',
      primaryCta: '見どころを探す',
      secondaryCta: '極寒サバイバルガイド',
      scroll: 'スクロール',
      scrollAria: '主な見どころへスクロール',
      heroImgAlt: 'シアンと深いブルーに輝く夜のハルビン氷雪大世界の壮大な氷の城',
      stats: [
        { value: '100万 m²', label: '園内面積' },
        { value: '25万 m³', label: '松花江の天然氷' },
        { value: '500m+', label: 'スーパー氷スライダー' },
        { value: '120m', label: '雪花観覧車' },
      ],
    },
    attractionsSection: {
      eyebrow: '主な見どころ',
      title: '凍てつく光のモニュメント。',
      subtitle: '各アトラクションを選ぶと、おすすめの時間帯、所要時間、夜景撮影のコツが表示されます。',
      bestPrefix: '最適:',
      items: {
        'imperial-ice-castles': {
          title: 'インペリアル・アイスキャッスル',
          category: '象徴的ランドマーク',
          shortDescription: '松花江の結晶氷で造られ、内側からシアンとサファイアの光が放たれる壮大な氷の塔。',
          fullDescription:
            '園内中央にそびえる多層の氷の城は、伝統様式とゴシック意匠を融合させ、毎冬、凍結した松花江から切り出された氷ブロックだけで再建されます。日没後は同期LED照明が氷全体を光の聖堂へと変貌させます。',
          duration: '60 – 90 分',
          bestTime: '16:45 – 19:30',
          highlights: [
            '高さ40mを超え、極北の夜空へ伸びる氷の尖塔',
            '実際に歩ける透き通った氷の回廊と光のアーチ',
            '広大な氷面プラザが映し出す圧巻の建築リフレクション',
          ],
          photoTip: '薄暮（16:30〜17:00）に低いアングルから狙うと、群青の空とシアンの光が美しく調和します。',
        },
        'super-ice-slide': {
          title: 'スーパー・アイススライダー',
          category: 'スリル体験',
          shortDescription: 'エレクトリックブルーとシアンの光帯に包まれた全長500m超の氷の滑走路。',
          fullDescription:
            '園内屈指の人気アトラクション。専用そりに乗ってLEDリボンが輝く複数レーンの氷の滑り台を一気に駆け下ります。澄んだ極寒の風と、きらめく氷の街並みを一望する爽快感は格別です。',
          duration: '30 – 90 分（待機含む）',
          bestTime: '15:30 または 19:30 以降',
          highlights: [
            '天然の川氷を削り出した並列マルチレーン',
            '安全装備とスタッフ誘導による安心の滑走',
            'カーブのLEDが夜間に美しい光の軌跡を演出',
          ],
          photoTip: '滑走中はスマホを内ポケットにしまい、降り場下の展望エリアから撮影しましょう。',
        },
        'midnight-illumination': {
          title: 'イルミネーション・ショー',
          category: 'ナイトスペクタクル',
          shortDescription: '連動する光線が高層氷塔を照らし、舞う雪結晶が極寒の夜空を光の海へ変えます。',
          fullDescription:
            '日が暮れるとメインステージと中央タワーが、精密な光の演出と重厚な音楽に合わせて目覚めます。氷のレリーフに映し出されるプロジェクションと空気中のダイヤモンドダストが幻想的な空間を生み出します。',
          duration: '1回 20 – 30 分',
          bestTime: '18:00 – 20:30',
          highlights: [
            '中央軸全体を連動させる建築規模のライティング',
            '視界の開けた屋外アンフィシアター設計',
            '時間帯ごとに入れ替わる冬の文化パフォーマンス',
          ],
          photoTip: 'ISOを少し上げて連写すると、シアンの光束に舞う雪粒を鮮明に捉えられます。',
        },
        'snowflake-ferris-wheel': {
          title: '雪花観覧車',
          category: 'スカイライン展望',
          shortDescription: '暖房完備のパノラマゴンドラから、光輝く氷の都市を360度一望。',
          fullDescription:
            '松北区にそびえる高さ120mの雪の結晶型観覧車は、園内で最も穏やかな展望スポットです。温度管理されたガラスゴンドラ内で手を温めながら、光の氷城と遠くの街並みを満喫できます。',
          duration: '25 – 35 分',
          bestTime: '17:00 – 19:00',
          highlights: [
            '映り込みを抑えた快適な暖房付きガラスゴンドラ',
            'すべての城と広場を見下ろす開放的な空中視界',
            '屋外散策の合間にぴったりな休息タイム',
          ],
          photoTip: 'レンズを窓ガラスに近づけて構えると、ゴンドラ内部の照明反射を防げます。',
        },
        'international-sculptures': {
          title: '国際氷彫刻ギャラリー',
          category: 'ファインアート',
          shortDescription: '世界各国の彫刻家が手作業で仕上げた氷の鳳凰や幾何学アーチ。',
          fullDescription:
            '毎シーズン世界から集う彫刻チームが、透明な松花江の氷を美術館級の芸術作品へと昇華させます。柔らかなバックライトが繊細なノミ跡や薄い羽根の質感まで浮かび上がらせます。',
          duration: '40 – 60 分',
          bestTime: '17:30 – 20:00',
          highlights: [
            'アジア・欧州・米州のアーティストによる作品群',
            '間近で質感を楽しめるディテール撮影向け歩道',
            '制作テーマを記したバイリンガル解説プレート',
          ],
          photoTip: '斜め後ろからの角度でポートレートモードを使うと、氷の透明な輪郭が際立ちます。',
        },
        'glacial-lounges': {
          title: 'ウォームアップ館＆アイスバー',
          category: 'ホスピタリティ',
          shortDescription: '散策の合間に温かい生姜茶や地元スイーツ、暖房付きラウンジでひと息。',
          fullDescription:
            '屋外の氷の街を快適に楽しむ秘訣はこまめな保温休憩です。園内各所にはユニークなアイスバーに加え、熱いコーヒーや生姜ナツメ茶、東北地方の温かい軽食を味わえるガラスパビリオンが点在しています。',
          duration: '休憩 20 – 40 分',
          bestTime: '45 – 60 分おき',
          highlights: [
            '充電スペースとトイレを備えた暖房付き屋内席',
            '名物のホットジンジャーティーやサンザシ飴、コーヒー',
            '幻想的な雰囲気の氷彫刻カウンター',
          ],
          photoTip: '暖かい屋内に入る前にカメラバッグを閉じておくと、レンズの急な結露を防げます。',
        },
      },
    },
    modal: {
      bestWindow: '最適時間帯',
      duration: '標準所要時間',
      avgTemp: '平均夜気温',
      highlights: '体験ハイライト',
      photoTip: '撮影アドバイス',
      closePreview: '閉じる',
      closeAria: 'アトラクション詳細を閉じる',
    },
    survivalGuide: {
      eyebrow: '極寒サバイバルガイド',
      titlePrefix: '備えるべき温度は',
      titleSuffix: '寒さを忘れて幻想の世界へ。',
      subtitle: '正しいレイヤリングさえ知っていれば極寒も快適です。体温・バッテリー・光のベストタイミングを揃える3つの鉄則をご紹介します。',
      pillars: [
        {
          number: '01',
          icon: 'layers',
          title: '3層レイヤリング術',
          summary: '動きやすさを保ちながら乾燥した体温を閉じ込めます。ハルビンの乾いた風には防風性が不可欠です。',
          points: [
            'ベース：メリノウールまたは化繊サーマル上下（綿素材は避ける）。',
            'ミドル：厚手フリースまたは700FP以上のダウンインナー。',
            'アウター：腰下まで覆うフード付き防風ロングダウンパーカー。',
            '末端対策：ウール靴下、防滑防水ブーツ、マフラー、スマホ対応手袋。',
          ],
        },
        {
          number: '02',
          icon: 'battery',
          title: '電子機器とバッテリー保護',
          summary: 'リチウム電池は氷点下で急速に消耗します。撮影時以外は体の近くで温めておきましょう。',
          points: [
            'スマホと予備バッテリーは体温に近い内側の胸ポケットへ。',
            'スマホケース背面にカイロを貼る（薄布を挟んで過熱防止）。',
            '10,000〜20,000mAhのモバイルバッテリーをバッグ内で保温。',
            '屋内に入る前に冷えたカメラをジッパー袋へ入れて結露防止。',
          ],
        },
        {
          number: '03',
          icon: 'clock',
          title: '夜景のベストタイミング',
          summary: '高緯度のハルビンは日没が早く、夕食前にはブルーアワーと全館点灯を同時に楽しめます。',
          points: [
            '15:30頃に入園すると日中の配置確認ができ、入場列も穏やかです。',
            '16:15〜16:45のマジックアワーに点灯の瞬間を狙いましょう。',
            '1時間ごとに約15分の暖房パビリオン休憩を挟みましょう。',
            '20:00以降は風冷えが強まるため、長時間立ち止まらない工夫を。',
          ],
        },
      ],
      timelineTitle: '最適ナイトライト・タイムライン',
      timeline: [
        {
          time: '15:30',
          label: 'アークティック到着',
          detail: '柔らかな午後の光が氷彫刻を照らし、入場列も比較的短め。',
        },
        {
          time: '16:30',
          label: 'ブルーアワー点灯',
          detail: '深い藍色の空を背景に、数千のLEDが次々と目覚めます。',
        },
        {
          time: '18:30',
          label: 'フルネオンナイト',
          detail: 'コントラストのピーク。氷面反射と連動照明ショーが圧巻です。',
        },
        {
          time: '21:30',
          label: 'ナイトフィナーレ',
          detail: '夜間メンテナンス閉門前の幻想的なラストタイム。',
        },
      ],
      checklist: {
        eyebrow: 'インタラクティブ持ち物リスト',
        title: '極寒対策の準備は万全ですか？',
        packed: '完了',
        reset: 'リセット',
        progressAria: '持ち物リスト進捗',
        completeBanner: 'すべての必須アイテムが揃いました。ハルビンの極寒ナイトへ出発する準備は万全です。',
        items: [
          { id: 'thermal-base', category: '衣類', label: 'メリノウール・サーマル上下（ベースレイヤー）' },
          { id: 'down-parka', category: '衣類', labelPrefix: '防風ロングダウンパーカー（対応温度 ', labelSuffix: ' 以下）' },
          { id: 'boots-grip', category: '衣類', label: '防水・防滑ソール付き防寒スノーブーツ' },
          { id: 'gloves-hat', category: '衣類', label: 'スマホ対応手袋・防風ニット帽・ネックウォーマー' },
          { id: 'heat-packs', category: '快適', label: '貼るカイロ（足先・体用、予備4〜6枚）' },
          { id: 'power-bank', category: '電子機器', label: '保温モバイルバッテリー＋耐寒充電ケーブル' },
          { id: 'zip-bag', category: '電子機器', label: 'カメラ結露防止用ジッパー付き密閉袋' },
          { id: 'passport-pay', category: '必需品', label: 'パスポート＋カード連携済み Alipay / WeChat Pay' },
        ],
      },
    },
    visitorInfo: {
      eyebrow: '海外旅行者向け案内',
      title: 'スムーズな到着のための実用ガイド。',
      subtitle: '松北区へのアクセス、開催シーズン、パスポートでのチケット購入、キャッシュレス決済のポイント。',
      blocks: [
        {
          id: 'transport',
          icon: 'train',
          eyebrow: 'アクセス',
          title: '市内・空港からの快適移動',
          items: [
            {
              label: 'ハルビン地下鉄2号線',
              detail: '「氷雪大世界駅」下車すぐ。中央大街から約15分で最も早く暖かいルートです。',
            },
            {
              label: '空港（HRB）からの移動',
              detail: 'ハルビン太平国際空港からシャトルバスまたは配車アプリ（DiDi）で約45〜55分。',
            },
            {
              label: 'タクシー＆DiDi',
              detail: '中国語表記「哈尔滨冰雪大世界」をスマホに保存しておくと案内がスムーズです。',
            },
          ],
        },
        {
          id: 'season',
          icon: 'calendar',
          eyebrow: '開催シーズン',
          title: 'ベストな旅行時期',
          items: [
            {
              label: '開催期間目安',
              detail: '12月下旬〜2月下旬（松花江の結氷状態により前後します）。',
            },
            {
              label: '標準営業時間',
              detail: '毎日 11:00 – 21:30。全面ライトアップは例年 16:30 ごろ開始します。',
            },
            {
              label: 'おすすめ滞在時間',
              detail: '暖房休憩や撮影時間を含め、園内で4〜5時間のゆとりある計画を。',
            },
          ],
        },
        {
          id: 'tickets',
          icon: 'ticket',
          eyebrow: 'チケット・決済',
          title: '海外ゲストの注意点',
          items: [
            {
              label: '参考入場料金',
              detail: '大人通常券は例年 ¥328元（約$45 USD）前後。VIPプランはシーズンにより変動します。',
            },
            {
              label: 'パスポート予約',
              detail: '外国人観光客は有効なパスポートを用い、公式ミニプログラムや窓口で購入可能です。',
            },
            {
              label: '決済と園内設備',
              detail: '渡航前にVisa/MastercardをAlipayまたはWeChat Payへ連携推奨。暖房ロッカー・診療所完備。',
            },
          ],
        },
      ],
      noteLabel: '旅行メモ:',
      noteText: '開園日・点灯時刻・入場料は天候や氷況により毎冬わずかに変動します。出発前に公式案内で最新情報をご確認ください。',
    },
    cta: {
      eyebrow: '極北の物語が待っている',
      titlePrefix: 'この',
      titleAccent: '氷の王国へ踏み出しますか？',
      subtitle: 'ハルビン氷雪大世界は、再び松花江へ溶け還るまでのわずか約2か月間だけの奇跡です。万全の防寒で、夕暮れ前に訪れてみてください。',
      primary: '見どころを探す',
      secondary: '持ち物を確認する',
    },
    footer: {
      tagline: 'ハルビン氷雪大世界の氷建築、極夜のイルミネーション、冬のホスピタリティを世界へ伝えるエディトリアルガイド。',
      explore: 'ナビゲーション',
      coordinates: '位置座標',
      location: 'ハルビン市松北区',
      seasonLabel: 'シーズン:',
      seasonWindow: '12月下旬 — 2月下旬',
      copyright: 'Harbin Winter Wonders. 独立トラベルショーケース。',
      disclaimer: '中国黒竜江省 · 気温とスケジュールは典型的な冬季目安です。',
    },
  },

  RU: {
    metaTitle: 'Harbin Winter Wonders — Гид по Харбинскому миру льда и снега',
    brandSecondary: 'Winter Wonders',
    nav: {
      attractions: 'Локации',
      survivalGuide: 'Гид по морозу',
      visitorInfo: 'Инфо для гостей',
      planVisit: 'Планировать',
      planYourVisit: 'Спланировать визит',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      temperatureLabel: 'Единицы температуры',
      languageLabel: 'Язык',
      themeLabel: 'Тема оформления',
      darkMode: 'Тёмная',
      lightMode: 'Светлая',
      switchToLight: 'Переключить на светлую тему',
      switchToDark: 'Переключить на тёмную тему',
      primaryAria: 'Основная навигация',
      mobileAria: 'Мобильная навигация',
      tempUnitAria: 'Единицы температуры',
    },
    hero: {
      feelsLike: 'Ощущается как',
      condition: 'Типичная зимняя ночь',
      switchTo: 'В',
      headlineLine1: 'Высечен изо льда.',
      headlineLine2: 'Озарён ночью.',
      subheadline:
        'Шагните в самое грандиозное зимнее королевство планеты. Каждую зиму кристальный лёд реки Сунгари превращается здесь в незабываемую симфонию ледяной архитектуры и неонового света.',
      primaryCta: 'Смотреть локации',
      secondaryCta: 'Гид по морозу',
      scroll: 'Листать',
      scrollAria: 'Перейти к основным локациям',
      heroImgAlt: 'Монументальные ледяные замки Харбинского мира льда и снега, сияющие голубым и бирюзовым светом ночью',
      stats: [
        { value: '1M m²', label: 'Площадь парка' },
        { value: '250k m³', label: 'Лёд реки Сунгари' },
        { value: '500m+', label: 'Ледяная горка' },
        { value: '120m', label: 'Колесо «Снежинка»' },
      ],
    },
    attractionsSection: {
      eyebrow: 'Главные локации',
      title: 'Монументы застывшего света.',
      subtitle: 'Выберите любую локацию, чтобы узнать лучшее время визита, длительность и советы по ночной съёмке.',
      bestPrefix: 'Лучшее время:',
      items: {
        'imperial-ice-castles': {
          title: 'Ледяные замки',
          category: 'Главный символ',
          shortDescription: 'Монументальные башни из кристального льда Сунгари с внутренней подсветкой цвета неона и сапфира.',
          fullDescription:
            'Возвышаясь в самом сердце парка, замки объединяют классические и готические силуэты, которые каждую зиму строятся заново из прозрачных глыб реки Сунгари. После заката синхронные LED-системы превращают лёд в сияющие соборы света.',
          duration: '60 – 90 мин',
          bestTime: '16:45 – 19:30',
          highlights: [
            'Башни высотой более 40 метров на фоне полярного неба',
            'Сквозные кристальные галереи и светящиеся арки',
            'Зеркальные отражения на широкой площади для эффектных кадров',
          ],
          photoTip: 'Снимайте с низкой точки в сумерках (16:30–17:00), чтобы глубокое синее небо гармонировало с неоновым льдом.',
        },
        'super-ice-slide': {
          title: 'Супер-ледяная горка',
          category: 'Экстрим',
          shortDescription: 'Спуск длиной более полукилометра по зеркальной ледяной трассе в потоке неонового света.',
          fullDescription:
            'Главный адреналиновый аттракцион парка предлагает спуститься на мягких санках по широким многополосным желобам с динамической LED-подсветкой. На скорости чувствуется морозный ветер и открывается панорама сияющего города.',
          duration: '30 – 90 мин (с очередью)',
          bestTime: '15:30 или после 19:30',
          highlights: [
            'Несколько параллельных дорожек из речного льда',
            'Защитное снаряжение и организованный старт',
            'Светящиеся виражи создают эффектные следы на фото',
          ],
          photoTip: 'Перед спуском уберите телефон во внутренний карман, а снимайте со смотровой площадки внизу.',
        },
        'midnight-illumination': {
          title: 'Световое шоу',
          category: 'Ночной спектакль',
          shortDescription: 'Лучи прожекторов скользят по ледяным шпилям, превращая морозный воздух в поток живого света.',
          fullDescription:
            'С наступлением ночи главная сцена и центральные башни оживают под синхронную музыку, архитектурную подсветку и проекции. Взвешенные в воздухе кристаллики льда ловят каждый импульс света словно парящие бриллианты.',
          duration: '20 – 30 мин за показ',
          bestTime: '18:00 – 20:30',
          highlights: [
            'Синхронизированная подсветка вдоль центральной оси парка',
            'Открытый амфитеатр с панорамным обзором',
            'Вечерние показы и зимние культурные выступления',
          ],
          photoTip: 'Слегка поднимите ISO и включите серийную съёмку, чтобы поймать искрящийся снег в лучах света.',
        },
        'snowflake-ferris-wheel': {
          title: 'Колесо «Снежинка»',
          category: 'Панорама города',
          shortDescription: 'Плавный подъём в тёплых панорамных кабинках с обзором 360° над сияющим ледяным Харбином.',
          fullDescription:
            'Гигантское колесо обозрения высотой 120 метров в форме светящейся снежинки — самая спокойная обзорная точка парка. В отапливаемых кабинках можно согреться, любуясь всем ледяным королевством и огнями города.',
          duration: '25 – 35 мин',
          bestTime: '17:00 – 19:00',
          highlights: [
            'Закрытые тёплые стеклянные кабинки с минимальными бликами',
            'Круговой обзор всех замков и центральных площадей',
            'Идеальная пауза для отдыха между прогулками на морозе',
          ],
          photoTip: 'Держите объектив ближе к стеклу кабины, чтобы избежать отражения внутренней подсветки.',
        },
        'international-sculptures': {
          title: 'Галерея ледяных скульптур',
          category: 'Высокое искусство',
          shortDescription: 'Изящные фениксы, геометрические арки и мифические образы от мастеров со всего мира.',
          fullDescription:
            'Каждый сезон команды скульпторов из разных стран превращают идеальные блоки льда в музейные полупрозрачные композиции. Мягкая задняя подсветка подчёркивает тончайшую резьбу и фактуру кристаллов.',
          duration: '40 – 60 мин',
          bestTime: '17:30 – 20:00',
          highlights: [
            'Работы мастеров из Азии, Европы и Америки',
            'Камерные дорожки для детальной крупной съёмки',
            'Информационные таблички с идеей каждой скульптуры',
          ],
          photoTip: 'Используйте портретный режим под боковым углом, чтобы подчеркнуть свечение прозрачных граней.',
        },
        'glacial-lounges': {
          title: 'Тёплые павильоны и ледяные бары',
          category: 'Отдых и уют',
          shortDescription: 'Восстановите силы горячим имбирным чаем, выпечкой и отдыхом в отапливаемых лаунжах.',
          fullDescription:
            'Лучший способ наслаждаться открытым ледяным городом — чередовать прогулки с тёплыми паузами. По всему парку расположены эффектные ледяные бары и стеклянные павильоны с кофе, имбирным чаем и горячей северо-восточной кухней.',
          duration: 'Перерывы по 20 – 40 мин',
          bestTime: 'Каждые 45 – 60 мин',
          highlights: [
            'Тёплые зоны отдыха с розетками и уборными',
            'Фирменный горячий имбирный чай, боярышник и кофе',
            'Атмосферные барные стойки, вырезанные изо льда',
          ],
          photoTip: 'Закрывайте фотосумку перед входом в тепло, чтобы холодный объектив не запотел мгновенно.',
        },
      },
    },
    modal: {
      bestWindow: 'Лучшее время',
      duration: 'Длительность',
      avgTemp: 'Ср. ночная темп.',
      highlights: 'Особенности',
      photoTip: 'Совет по съёмке',
      closePreview: 'Закрыть',
      closeAria: 'Закрыть окно локации',
    },
    survivalGuide: {
      eyebrow: 'Гид по выживанию на морозе',
      titlePrefix: 'Готовы к',
      titleSuffix: 'Созданы для комфортных прогулок.',
      subtitle: 'Северный холод кажется мягким, если одеться правильно. Следуйте трём проверенным правилам для тепла, заряда техники и идеального света.',
      pillars: [
        {
          number: '01',
          icon: 'layers',
          title: 'Броня из трёх слоёв',
          summary: 'Удерживайте сухое тепло без скованности движений. При харбинском ветре защита от продувания так же важна, как пух.',
          points: [
            'База: термобельё из шерсти мериноса или синтетики (без хлопка).',
            'Средний слой: плотный флис или пуховый жилет/куртка 700+.',
            'Верх: длинная ветронепроницаемая парка ниже бёдер с капюшоном.',
            'Детали: шерстяные носки, зимние сапоги с протектором, шарф и сенсорные перчатки.',
          ],
        },
        {
          number: '02',
          icon: 'battery',
          title: 'Защита техники и батарей',
          summary: 'Литиевые аккумуляторы быстро садятся на морозе. Держите электронику ближе к телу до момента съёмки.',
          points: [
            'Храните телефоны и запасные батареи во внутренних нагрудных карманах.',
            'Приклейте грелку к обратной стороне чехла смартфона (через ткань).',
            'Носите пауэрбанк 10 000–20 000 мАч в утеплённом отделении рюкзака.',
            'Убирайте холодную камеру в зип-пакет перед входом в тёплый павильон.',
          ],
        },
        {
          number: '03',
          icon: 'clock',
          title: 'Тайминг вечернего света',
          summary: 'Зимой в Харбине темнеет рано — вы увидите и «синий час», и полную иллюминацию ещё до ужина.',
          points: [
            'Приезжайте около 15:30: меньше очередей и видна архитектура при свете.',
            'Поймайте переход в 16:15–16:45, когда зажигаются внутренние огни.',
            'Делайте 15-минутные паузы в тёплых павильонах каждый час.',
            'После 20:00 избегайте долгой неподвижности на сильном ветру.',
          ],
        },
      ],
      timelineTitle: 'Лучшее время для ночного света',
      timeline: [
        {
          time: '15:30',
          label: 'Прибытие',
          detail: 'Мягкое солнце подсвечивает чистую резьбу, а очереди на вход короче.',
        },
        {
          time: '16:30',
          label: 'Синий час',
          detail: 'Тысячи внутренних светодиодов загораются на фоне тёмно-синего неба.',
        },
        {
          time: '18:30',
          label: 'Пик неона',
          detail: 'Максимальный контраст, отражения на льду и синхронные световые шоу.',
        },
        {
          time: '21:30',
          label: 'Финал вечера',
          detail: 'Заключительные атмосферные кадры перед ночным закрытием парка.',
        },
      ],
      checklist: {
        eyebrow: 'Интерактивный чек-лист',
        title: 'Вы готовы к арктическому морозу?',
        packed: 'готово',
        reset: 'Сбросить',
        progressAria: 'Прогресс сборов',
        completeBanner: 'Всё необходимое отмечено — ваш багаж готов к зимней ночи в Харбине.',
        items: [
          { id: 'thermal-base', category: 'Одежда', label: 'Термобельё из шерсти мериноса (верх и низ)' },
          { id: 'down-parka', category: 'Одежда', labelPrefix: 'Длинная ветрозащитная парка (ниже ', labelSuffix: ')' },
          { id: 'boots-grip', category: 'Одежда', label: 'Утеплённые водонепроницаемые сапоги с противоскользящей подошвой' },
          { id: 'gloves-hat', category: 'Одежда', label: 'Сенсорные перчатки, тёплая шапка и бафф' },
          { id: 'heat-packs', category: 'Комфорт', label: 'Самоклеящиеся грелки для ног и тела (4–6 запасных)' },
          { id: 'power-bank', category: 'Техника', label: 'Утеплённый пауэрбанк + морозостойкий кабель' },
          { id: 'zip-bag', category: 'Техника', label: 'Зип-пакет от конденсата для камеры и объектива' },
          { id: 'passport-pay', category: 'Важное', label: 'Паспорт + Alipay / WeChat Pay с привязанной картой' },
        ],
      },
    },
    visitorInfo: {
      eyebrow: 'Инфо для международных гостей',
      title: 'Удобное прибытие в столицу зимы.',
      subtitle: 'Ключевая логистика для района Сунбэй, расписание фестиваля, покупка билетов по паспорту и безналичная оплата.',
      blocks: [
        {
          id: 'transport',
          icon: 'train',
          eyebrow: 'Как добраться',
          title: 'Метро, такси и аэропорт',
          items: [
            {
              label: 'Метро Харбина, линия 2',
              detail: 'Выход прямо на станции «Ice and Snow World» — самый быстрый и тёплый путь (~15 мин от Центральной улицы).',
            },
            {
              label: 'Из аэропорта (HRB)',
              detail: 'Аэропорт Тайпин находится примерно в 45–55 минутах на шаттле или через такси DiDi.',
            },
            {
              label: 'Такси и DiDi',
              detail: 'Сохраните китайское название «哈尔滨冰雪大世界», чтобы легко показать водителю.',
            },
          ],
        },
        {
          id: 'season',
          icon: 'calendar',
          eyebrow: 'Сезон фестиваля',
          title: 'Когда лучше ехать',
          items: [
            {
              label: 'Основной сезон',
              detail: 'С конца декабря по конец февраля в зависимости от прочности льда на реке Сунгари.',
            },
            {
              label: 'Обычные часы работы',
              detail: 'Ежедневно 11:00 – 21:30; полная иллюминация обычно включается около 16:30.',
            },
            {
              label: 'Рекомендуемое время',
              detail: 'Закладывайте 4 – 5 спокойных часов в парке с паузами на обогрев и фото.',
            },
          ],
        },
        {
          id: 'tickets',
          icon: 'ticket',
          eyebrow: 'Билеты и советы',
          title: 'Памятка путешественнику',
          items: [
            {
              label: 'Ориентировочная цена',
              detail: 'Стандартный взрослый билет обычно от ¥328 CNY (~$45 USD); VIP-тарифы меняются по сезонам.',
            },
            {
              label: 'Покупка по паспорту',
              detail: 'Иностранные гости могут приобрести билеты по паспорту в официальных мини-программах или кассах.',
            },
            {
              label: 'Оплата и удобства',
              detail: 'Заранее привяжите карту к Alipay или WeChat Pay. На территории есть тёплые камеры хранения и медпункт.',
            },
          ],
        },
      ],
      noteLabel: 'Примечание:',
      noteText: 'Даты открытия, время подсветки и цены на билеты могут немного меняться каждую зиму в зависимости от погоды. Уточняйте детали перед выездом.',
    },
    cta: {
      eyebrow: 'Ваша арктическая глава ждёт',
      titlePrefix: 'Готовы шагнуть в',
      titleAccent: 'ледяное королевство?',
      subtitle: 'Мир льда и снега в Харбине существует всего около двух месяцев в году, прежде чем растаять и вернуться в реку Сунгари. Одевайтесь теплее и приезжайте до заката.',
      primary: 'Смотреть локации',
      secondary: 'Проверить чек-лист',
    },
    footer: {
      tagline: 'Редакционный международный гид, посвящённый ледяной архитектуре, свету полярной ночи и гостеприимству Харбина.',
      explore: 'Навигация',
      coordinates: 'Координаты',
      location: 'Район Сунбэй, Харбин',
      seasonLabel: 'Сезон:',
      seasonWindow: 'Конец дек — Конец фев',
      copyright: 'Harbin Winter Wonders. Независимый туристический проект.',
      disclaimer: 'Провинция Хэйлунцзян, Китай · Температура и расписание отражают типичные зимние условия.',
    },
  },
};
