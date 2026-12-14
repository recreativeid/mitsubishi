// Complete Mitsubishi Pekanbaru Vehicle Catalog (34 Individual Variants)
// Excludes discontinued Pajero Dakar Ultimate 4x2 AT (747jt) & sold-out Triton DC HDX AY 2025
const MOBIL_CATEGORIES = [
  {
    id: 'pajero',
    label: 'Pajero Sport',
    eyebrow: 'NEW PAJERO SPORT & ALL NEW MY 26',
    title: 'Born for adventure.',
    desc: 'SUV tangguh berkarakter premium — termasuk 4 varian terbaru All New Pajero Sport MY 26 Head Unit 8" & 12".',
    kreditTab: 'bungaRingan',
    videos: [
      { src: 'assets/video/pajero-1.mp4', label: 'Video Showcase Pajero Sport 1' },
      { src: 'assets/video/pajero-2.mp4', label: 'Video Showcase Pajero Sport 2' }
    ]
  },
  {
    id: 'destinator',
    label: 'Destinator',
    eyebrow: 'NEW DESTINATOR · PREMIUM FAMILY SUV',
    title: 'Make every destination meaningful.',
    desc: 'SUV keluarga 7-seater dengan desain berkelas dan ruang kabin lega untuk perjalanan istimewa.',
    kreditTab: 'bungaRingan'
  },
  {
    id: 'xforce',
    label: 'Xforce & HEV',
    eyebrow: 'NEW XFORCE & XFORCE HEV',
    title: 'Urban confidence, redefined.',
    desc: 'Compact SUV futuristik dengan pilihan mesin bensin hingga teknologi Hybrid (HEV) untuk mobilitas modern.',
    kreditTab: 'xforce'
  },
  {
    id: 'xpander-cross',
    label: 'Xpander Cross',
    eyebrow: 'NEW XPANDER CROSS',
    title: 'Adventure meets comfort.',
    desc: 'Perpaduan kenyamanan MPV keluarga dengan tampilan SUV yang sporty dan ground clearance tinggi.',
    kreditTab: 'bungaRingan'
  },
  {
    id: 'xpander',
    label: 'Xpander',
    eyebrow: 'NEW XPANDER · NEXT GENERATION MPV',
    title: 'Space for everything that matters.',
    desc: 'MPV andalan keluarga Indonesia dengan kabin lapang, suspensi nyaman, dan efisiensi optimal.',
    kreditTab: 'bungaRingan'
  },
  {
    id: 'triton',
    label: 'All New Triton',
    eyebrow: 'ALL NEW TRITON 2026 LINEUP',
    title: 'Engineered for Every Terrain.',
    desc: 'Pilihan lengkap 6 varian Single Cabin & Double Cabin 4x4 / 4x2 untuk tambang, perkebunan, proyek, maupun harian.',
    kreditTab: 'triton'
  },
  {
    id: 'niaga',
    label: 'Niaga (Canter & L300)',
    eyebrow: 'KENDARAAN NIAGA & COMMERCIAL',
    title: 'Tangguh untuk Kelancaran Usaha.',
    desc: 'Mitsubishi Fuso Canter FE 75 SHDX dan Pickup Legendaris Colt L300 Euro 4 (Flat Deck & Cab Chassis).',
    kreditTab: 'niaga'
  }
];

const MOBIL_CATALOG = [
  // ==================== 1. PAJERO SPORT & MY 26 (9 VARIAN — TANPA DAKAR ULTIMATE 4x2 747 JT) ====================
  {
    id: 'pajero-my26-ult-12',
    category: 'pajero',
    badge: 'NEW MY 26',
    isNew: true,
    sub: 'ALL NEW PAJERO SPORT MY 26 · 4x4',
    name: 'Ultimate 4x4 Head Unit 12"',
    desc: 'Varian terbaru MY 26 4x4 dengan layar Head Unit 12", kamera 360°, velg 18" dual-tone/black, dan atap sunroof.',
    price: 807000000,
    priceLabel: 'Rp807.000.000',
    specs: [
      ['Tipe Eksterior', '4x4 · Sunroof · Velg 18" Alloy'],
      ['Head Unit MY 26', '12 Inch Floating Display']
    ],
    img: 'assets/cars/pajero-my26-ult-12.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya All New Pajero Sport MY 26 Ultimate 4x4 Head Unit 12 inci (OTR Rp807 Juta)'
  },
  {
    id: 'pajero-my26-ult-8',
    category: 'pajero',
    badge: 'NEW MY 26',
    isNew: true,
    sub: 'ALL NEW PAJERO SPORT MY 26 · 4x4',
    name: 'Ultimate 4x4 Head Unit 8"',
    desc: 'Varian terbaru MY 26 4x4 dilengkapi Head Unit 8", Super Select 4WD-II, velg 18" dual-tone, dan Diamond Sense ADAS.',
    price: 802000000,
    priceLabel: 'Rp802.000.000',
    specs: [
      ['Tipe Eksterior', '4x4 · Sunroof · Velg 18" Two-Tone'],
      ['Head Unit MY 26', '8 Inch SDA Display']
    ],
    img: 'assets/cars/pajero-my26-ult-8.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya All New Pajero Sport MY 26 Ultimate 4x4 Head Unit 8 inci (OTR Rp802 Juta)'
  },
  {
    id: 'pajero-my26-dakar-12',
    category: 'pajero',
    badge: 'NEW MY 26',
    isNew: true,
    sub: 'ALL NEW PAJERO SPORT MY 26 · 4x2',
    name: 'Dakar 4x2 Head Unit 12"',
    desc: 'All New Pajero Sport MY 26 Dakar 4x2 dengan pembaruan layar Head Unit 12", lampu Full LED, dan sunroof.',
    price: 707500000,
    priceLabel: 'Rp707.500.000',
    specs: [
      ['Tipe Eksterior', '4x2 · Sunroof · Velg 18" Two-Tone'],
      ['Head Unit MY 26', '12 Inch Floating Display']
    ],
    img: 'assets/cars/pajero-my26-dakar-12.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya All New Pajero Sport MY 26 Dakar 4x2 Head Unit 12 inci (OTR Rp707,5 Juta)'
  },
  {
    id: 'pajero-my26-dakar-8',
    category: 'pajero',
    badge: 'NEW MY 26',
    isNew: true,
    sub: 'ALL NEW PAJERO SPORT MY 26 · 4x2',
    name: 'Dakar 4x2 Head Unit 8"',
    desc: 'All New Pajero Sport MY 26 Dakar 4x2 dengan Head Unit 8", grille Dynamic Shield krom tegas, dan velg 18" two-tone.',
    price: 702500000,
    priceLabel: 'Rp702.500.000',
    specs: [
      ['Tipe Eksterior', '4x2 · LED + DRL · Velg 18" Two-Tone'],
      ['Head Unit MY 26', '8 Inch SDA Display']
    ],
    img: 'assets/cars/pajero-my26-dakar-8.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya All New Pajero Sport MY 26 Dakar 4x2 Head Unit 8 inci (OTR Rp702,5 Juta)'
  },
  {
    id: 'pajero-dakar-ult-4x4',
    category: 'pajero',
    sub: 'NEW PAJERO SPORT · 4x4 A/T',
    name: 'Dakar Ultimate 4x4 AT',
    desc: 'Flagship SUV 4x4 dengan Super Select 4WD-II dan paket keselamatan aktif terlengkap.',
    price: 812000000,
    priceLabel: 'Rp812.000.000',
    specs: [
      ['Bunga Ringan 59 Bln', 'Rp14.073.000 / bln'],
      ['TDP Mulai', 'Rp189.049.000']
    ],
    img: 'assets/cars/pajero-studio.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Pajero Sport Dakar Ultimate 4x4 AT (OTR Rp812 Juta)'
  },
  {
    id: 'pajero-dakar-4x2',
    category: 'pajero',
    sub: 'NEW PAJERO SPORT · 4x2 A/T',
    name: 'Dakar 4x2 AT',
    desc: 'Varian favorit dengan transmisi 8-percepatan, sunroof, dan tenaga mesin 181 PS.',
    price: 700000000,
    priceLabel: 'Rp700.000.000',
    specs: [
      ['Bunga Ringan 59 Bln', 'Rp12.090.000 / bln'],
      ['TDP Mulai', 'Rp156.040.000']
    ],
    img: 'assets/cars/pajero-dakar-4x2.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Pajero Sport Dakar 4x2 AT (OTR Rp700 Juta)'
  },
  {
    id: 'pajero-glx-4x4',
    category: 'pajero',
    sub: 'NEW PAJERO SPORT · 4x4 M/T',
    name: 'GLX 4x4 MT',
    desc: 'SUV 4x4 transmisi manual dengan velg 16" single-tone ban profil tebal (khusus medan berat), tanpa sunroof.',
    price: 650000000,
    priceLabel: 'Rp650.000.000',
    specs: [
      ['Ciri Fisik', 'Velg 16" Single-Tone · Ban Tebal'],
      ['Bunga Ringan 59 Bln', 'Rp11.227.000 / bln']
    ],
    img: 'assets/cars/pajero-glx-4x4.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Pajero Sport GLX 4x4 MT (OTR Rp650 Juta)'
  },
  {
    id: 'pajero-exceed-at',
    category: 'pajero',
    sub: 'NEW PAJERO SPORT · 4x2 A/T',
    name: 'Exceed 4x2 AT',
    desc: 'Varian Exceed 4x2 A/T tampil elegan dengan velg 18" single-tone silver, grille simpel, dan tanpa sunroof.',
    price: 637000000,
    priceLabel: 'Rp637.000.000',
    specs: [
      ['Ciri Fisik', 'Velg 18" Single-Tone · Tanpa Sunroof'],
      ['Bunga Ringan 59 Bln', 'Rp11.003.000 / bln']
    ],
    img: 'assets/cars/pajero-exceed-at.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Pajero Sport Exceed 4x2 AT (OTR Rp637 Juta)'
  },
  {
    id: 'pajero-exceed-mt',
    category: 'pajero',
    sub: 'NEW PAJERO SPORT · 4x2 M/T',
    name: 'Exceed 4x2 MT',
    desc: 'Pilihan efisien bermesin diesel turbo dengan tampilan tegas dan kabin 7 penumpang lega.',
    price: 622000000,
    priceLabel: 'Rp622.000.000',
    specs: [
      ['Bunga Ringan 59 Bln', 'Rp10.744.000 / bln'],
      ['TDP Mulai', 'Rp146.658.000']
    ],
    img: 'assets/cars/pajero-exceed-mt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Pajero Sport Exceed 4x2 MT (OTR Rp622 Juta)'
  },

  // ==================== 2. DESTINATOR (5 VARIAN) ====================
  {
    id: 'destinator-anniv',
    category: 'destinator',
    badge: 'SPECIAL EDITION',
    sub: 'DESTINATOR · 55TH ANNIVERSARY',
    name: 'Destinator 55th Anniversary Edition',
    desc: 'Edisi terbatas berbasis Ultimate Premium: cat Two-Tone atap hitam, emblem kap hitam "DESTINATOR", lencana 55th & e-Mirror DVR.',
    price: 528500000,
    priceLabel: 'Rp528.500.000',
    specs: [
      ['Ciri Eksklusif', 'Atap Two-Tone + Emblem Kap + e-Mirror'],
      ['Angsuran 71 Bln', 'Rp8.449.000 / bln']
    ],
    img: 'assets/cars/destinator-anniv.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Mitsubishi Destinator 55th Anniversary Edition'
  },
  {
    id: 'destinator-ult-prem',
    category: 'destinator',
    sub: 'DESTINATOR · FLAGSHIP',
    name: 'Destinator Ultimate Premium',
    desc: 'Varian flagship dengan atap kaca Panoramic Sunroof, Power Tailgate kick sensor, Yamaha Audio 8 speaker, & velg 18" two-tone.',
    price: 523000000,
    priceLabel: 'Rp523.000.000',
    specs: [
      ['Ciri Fisik', 'Panoramic Sunroof · Power Tailgate'],
      ['Angsuran 71 Bln', 'Rp8.361.000 / bln']
    ],
    img: 'assets/cars/destinator-ult-prem.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Mitsubishi Destinator Ultimate Premium'
  },
  {
    id: 'destinator-ult',
    category: 'destinator',
    sub: 'DESTINATOR · ULTIMATE',
    name: 'Destinator Ultimate',
    desc: 'Tampilan mewah full LED, ornamen grille & bumper krom eksklusif, velg 18" two-tone, serta fitur keselamatan aktif lengkap.',
    price: 492000000,
    priceLabel: 'Rp492.000.000',
    specs: [
      ['Ciri Fisik', 'Full LED · Velg 18" Two-Tone'],
      ['Angsuran 71 Bln', 'Rp7.878.000 / bln']
    ],
    img: 'assets/cars/destinator-ult.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Mitsubishi Destinator Ultimate'
  },
  {
    id: 'destinator-exceed',
    category: 'destinator',
    sub: 'DESTINATOR · EXCEED',
    name: 'Destinator Exceed',
    desc: 'Bumper bawah sewarna bodi (body-color), sudah dilengkapi lampu DRL dan Fog Lamp LED, serta Dual Zone AC.',
    price: 435000000,
    priceLabel: 'Rp435.000.000',
    specs: [
      ['Ciri Fisik', 'Bumper Body-Color · DRL & Fog Lamp'],
      ['Angsuran 71 Bln', 'Rp6.990.000 / bln']
    ],
    img: 'assets/cars/destinator-exceed.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Mitsubishi Destinator Exceed'
  },
  {
    id: 'destinator-gls',
    category: 'destinator',
    sub: 'DESTINATOR · GLS',
    name: 'Destinator GLS',
    desc: 'Varian entry-level fungsional: bagian bawah bumper aksen hitam doff, tanpa DRL/fog lamp depan, velg 18" Gun Metal.',
    price: 406000000,
    priceLabel: 'Rp406.000.000',
    specs: [
      ['Ciri Fisik', 'Bumper Hitam Doff · Velg Gun Metal'],
      ['Angsuran 71 Bln', 'Rp6.536.000 / bln']
    ],
    img: 'assets/cars/destinator-gls.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya Mitsubishi Destinator GLS'
  },

  // ==================== 3. NEW XFORCE & HEV (3 VARIAN) ====================
  {
    id: 'xforce-hev',
    category: 'xforce',
    badge: 'HYBRID HEV',
    sub: 'NEW XFORCE · HYBRID',
    name: 'New Xforce HEV',
    desc: 'Versi Hybrid 2026: atap Two-Tone dengan Panoramic Roof, velg Aero 18" khusus HEV, emblem HYBRID EV, & lampu belakang smoke.',
    price: 447000000,
    priceLabel: 'Rp447.000.000',
    specs: [
      ['Ciri Fisik HEV', 'Velg Aero 18" · Badge HEV · Atap 2-Tone'],
      ['DP 10% · 71 Bln', 'Rp7.834.000 / bln']
    ],
    img: 'assets/cars/xforce-hev.jpg',
    kreditTab: 'xforce',
    waText: 'Halo Pak Habib, saya ingin tanya New Xforce HEV (OTR Rp447 Juta)'
  },
  {
    id: 'xforce-ultimate',
    category: 'xforce',
    sub: 'NEW XFORCE · ULTIMATE',
    name: 'New Xforce Ultimate',
    desc: 'Mesin bensin 1.5L: bagasi elektrik Hands-free Kick Sensor, velg 18" Dynamic Shield, DRL T-Shape, & Yamaha Audio.',
    price: 402000000,
    priceLabel: 'Rp402.000.000',
    specs: [
      ['Ciri Fisik ICE', 'Non-HEV · Kick Sensor Power Tailgate'],
      ['DP 10% · 71 Bln', 'Rp7.068.000 / bln']
    ],
    img: 'assets/cars/xforce-ultimate.jpg',
    kreditTab: 'xforce',
    waText: 'Halo Pak Habib, saya ingin tanya New Xforce Ultimate (OTR Rp402 Juta)'
  },
  {
    id: 'xforce-exceed',
    category: 'xforce',
    sub: 'NEW XFORCE · EXCEED',
    name: 'New Xforce Exceed',
    desc: 'Varian bensin Exceed atap polos sewarna bodi (tanpa atap panoramik) & pintu bagasi manual, tetap tangguh ground clearance 222 mm.',
    price: 390000000,
    priceLabel: 'Rp390.000.000',
    specs: [
      ['Ciri Fisik', 'Atap Monotone · Bagasi Manual'],
      ['DP 10% · 71 Bln', 'Rp6.858.000 / bln']
    ],
    img: 'assets/cars/xforce-exceed.jpg',
    kreditTab: 'xforce',
    waText: 'Halo Pak Habib, saya ingin tanya New Xforce Exceed (OTR Rp390 Juta)'
  },

  // ==================== 4. NEW XPANDER CROSS (2 VARIAN) ====================
  {
    id: 'xpander-cross-cvt',
    category: 'xpander-cross',
    sub: 'NEW XPANDER CROSS · CVT',
    name: 'Xpander Cross CVT Premium',
    desc: 'Kenyamanan CVT halus dipadukan fitur Active Yaw Control (AYC) dan interior premium.',
    price: 426500000,
    priceLabel: 'Rp426.500.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp7.110.000 / bln'],
      ['TDP Mulai', 'Rp122.903.000']
    ],
    img: 'assets/cars/xpander-cross-cvt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander Cross CVT Premium'
  },
  {
    id: 'xpander-cross-mt',
    category: 'xpander-cross',
    sub: 'NEW XPANDER CROSS · M/T',
    name: 'Xpander Cross MT',
    desc: 'Sensasi berkendara responsif dengan transmisi manual dan gaya SUV tangguh untuk keluarga.',
    price: 394000000,
    priceLabel: 'Rp394.000.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp6.581.000 / bln'],
      ['TDP Mulai', 'Rp117.721.000']
    ],
    img: 'assets/cars/xpander-cross-mt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander Cross MT'
  },

  // ==================== 5. NEW XPANDER (6 VARIAN) ====================
  {
    id: 'xpander-ult-cvt',
    category: 'xpander',
    sub: 'NEW XPANDER · ULTIMATE CVT',
    name: 'New Xpander Ultimate CVT',
    desc: 'Varian tertinggi New Xpander: velg besar 17" Two-Tone, Full LED (Headlamp + Fog Lamp), aksen Satin Chrome & antena Shark Fin.',
    price: 401500000,
    priceLabel: 'Rp401.500.000',
    specs: [
      ['Ciri Fisik', 'Velg 17" Two-Tone · Full LED · Satin Chrome'],
      ['Angsuran 59 Bln', 'Rp6.706.000 / bln']
    ],
    img: 'assets/cars/xpander-ult-cvt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander Ultimate CVT'
  },
  {
    id: 'xpander-ult-mt',
    category: 'xpander',
    sub: 'NEW XPANDER · ULTIMATE M/T',
    name: 'New Xpander Ultimate MT',
    desc: 'Tampilan Ultimate (velg 17" Two-Tone, LED Fog Lamp, aksen Satin Chrome) dengan kontrol penuh transmisi manual.',
    price: 376000000,
    priceLabel: 'Rp376.000.000',
    specs: [
      ['Ciri Fisik', 'Velg 17" Two-Tone · Full LED Exterior'],
      ['Angsuran 59 Bln', 'Rp6.281.000 / bln']
    ],
    img: 'assets/cars/xpander-ult-mt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander Ultimate MT'
  },
  {
    id: 'xpander-exc-cvt',
    category: 'xpander',
    sub: 'NEW XPANDER · EXCEED TOURER CVT',
    name: 'New Xpander Exceed Tourer CVT',
    desc: 'Menggunakan velg 16" Two-Tone, lampu utama T-Shape LED Projector (fog lamp halogen), & bumper aero skirt hitam.',
    price: 352500000,
    priceLabel: 'Rp352.500.000',
    specs: [
      ['Ciri Fisik', 'Velg 16" Two-Tone · LED Projector'],
      ['Angsuran 59 Bln', 'Rp5.889.000 / bln']
    ],
    img: 'assets/cars/xpander-exc-cvt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander Exceed Tourer CVT'
  },
  {
    id: 'xpander-exc-mt',
    category: 'xpander',
    sub: 'NEW XPANDER · EXCEED TOURER M/T',
    name: 'New Xpander Exceed Tourer MT',
    desc: 'Tampilan Exceed Tourer (velg 16" Two-Tone & LED Projector) dengan transmisi manual hemat bahan bakar dan promo bunga 0%.',
    price: 340500000,
    priceLabel: 'Rp340.500.000',
    specs: [
      ['Ciri Fisik', 'Velg 16" Two-Tone · LED Projector'],
      ['Angsuran 59 Bln', 'Rp5.689.000 / bln']
    ],
    img: 'assets/cars/xpander-exc-mt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander Exceed Tourer MT'
  },
  {
    id: 'xpander-gls-cvt',
    category: 'xpander',
    sub: 'NEW XPANDER · GLS CVT',
    name: 'New Xpander GLS CVT',
    desc: 'Varian ekonomis bertransmisi CVT dengan velg 15" Single-Tone ban tebal & headlamp halogen fungsional.',
    price: 337000000,
    priceLabel: 'Rp337.000.000',
    specs: [
      ['Ciri Fisik', 'Velg 15" Single-Tone · Halogen'],
      ['Angsuran 59 Bln', 'Rp5.631.000 / bln']
    ],
    img: 'assets/cars/xpander-gls-cvt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander GLS CVT'
  },
  {
    id: 'xpander-gls-mt',
    category: 'xpander',
    sub: 'NEW XPANDER · GLS M/T',
    name: 'New Xpander GLS MT',
    desc: 'Varian MPV paling ekonomis dengan velg 15" Single-Tone, headlamp halogen, dan kabin 7 penumpang lega.',
    price: 327000000,
    priceLabel: 'Rp327.000.000',
    specs: [
      ['Ciri Fisik', 'Velg 15" Single-Tone · Ekonomis'],
      ['Angsuran 59 Bln', 'Rp5.464.000 / bln']
    ],
    img: 'assets/cars/xpander-gls-mt.jpg',
    kreditTab: 'bungaRingan',
    waText: 'Halo Pak Habib, saya ingin tanya New Xpander GLS MT'
  },

  // ==================== 6. ALL NEW TRITON 2026 (6 VARIAN — TANPA AY 2025) ====================
  {
    id: 'triton-dc-ultimate',
    category: 'triton',
    sub: 'DOUBLE CABIN · 4x4 A/T',
    name: 'All New Triton DC Ultimate 4x4',
    desc: 'Double Cabin 4 pintu flagship: velg alloy dark gloss 18", styling bar bak belakang, & fitur keselamatan terlengkap.',
    price: 646500000,
    priceLabel: 'Rp646.500.000',
    specs: [
      ['Bentuk Fisik', '4 Pintu Double Cabin · Dark Alloy 18"'],
      ['ADDB Bayar I', 'Rp133.400.000']
    ],
    img: 'assets/cars/triton-dc-ultimate.jpg',
    kreditTab: 'triton',
    waText: 'Halo Pak Habib, saya ingin tanya All New Triton DC Ultimate 4x4 AT'
  },
  {
    id: 'triton-dc-exceed',
    category: 'triton',
    sub: 'DOUBLE CABIN · 4x4 M/T & A/T',
    name: 'All New Triton DC Exceed 4x4',
    desc: 'Double Cabin 4 pintu dengan grille Dynamic Shield, overfender bodi, & velg alloy modern untuk bisnis maupun pribadi.',
    price: 619000000,
    priceLabel: 'Rp619.000.000',
    specs: [
      ['Bentuk Fisik', '4 Pintu Double Cabin · Velg Alloy'],
      ['ADDB Bayar I', 'Rp127.900.000']
    ],
    img: 'assets/cars/triton-dc-exceed.jpg',
    kreditTab: 'triton',
    waText: 'Halo Pak Habib, saya ingin tanya All New Triton DC Exceed 4x4'
  },
  {
    id: 'triton-dc-gls',
    category: 'triton',
    sub: 'DOUBLE CABIN · 4x4 M/T',
    name: 'All New Triton DC GLS 4x4',
    desc: 'Double Cabin 4 pintu serbaguna untuk fleet perusahaan, velg alloy silver tanpa sports bar, & penggerak 4x4.',
    price: 553000000,
    priceLabel: 'Rp553.000.000',
    specs: [
      ['Bentuk Fisik', '4 Pintu Double Cabin · Fleet 4x4'],
      ['ADDB Bayar I', 'Rp114.700.000']
    ],
    img: 'assets/cars/triton-dc-gls.jpg',
    kreditTab: 'triton',
    waText: 'Halo Pak Habib, saya ingin tanya All New Triton DC GLS 4x4 MT'
  },
  {
    id: 'triton-dc-hdx',
    category: 'triton',
    sub: 'DOUBLE CABIN · HEAVY DUTY 4x4',
    name: 'All New Triton DC HDX 4x4',
    desc: 'Double Cabin 4 pintu khusus medan berat: bumper & spion hitam doff anti-gores, velg kaleng (steel wheels) Heavy Duty.',
    price: 540000000,
    priceLabel: 'Rp540.000.000',
    specs: [
      ['Bentuk Fisik', '4 Pintu Heavy Duty · Velg Steel 4x4'],
      ['ADDB Bayar I', 'Rp112.100.000']
    ],
    img: 'assets/cars/triton-dc-hdx.jpg',
    kreditTab: 'triton',
    waText: 'Halo Pak Habib, saya ingin tanya All New Triton DC HDX 4x4 2026'
  },
  {
    id: 'triton-sc-hdx',
    category: 'triton',
    sub: 'SINGLE CABIN · HEAVY DUTY 4x4',
    name: 'All New Triton SC HDX 4x4',
    desc: 'Single Cabin 2 pintu dengan bak muatan ekstra panjang, velg steel heavy-duty, stiker 4x4 Diff Lock, untuk kebun & tambang.',
    price: 504800000,
    priceLabel: 'Rp504.800.000',
    specs: [
      ['Bentuk Fisik', '2 Pintu Single Cabin · Bak Panjang 4x4'],
      ['TDP / Angs 60 Bln', 'Rp127,2 Jt / Rp9.978.000']
    ],
    img: 'assets/cars/triton-sc-hdx.jpg',
    kreditTab: 'triton',
    waText: 'Halo Pak Habib, saya ingin tanya All New Triton SC HDX 4x4'
  },
  {
    id: 'triton-sc-glx',
    category: 'triton',
    sub: 'SINGLE CABIN · 4x2 NIAGA',
    name: 'All New Triton SC GLX 4x2',
    desc: 'Single Cabin 2 pintu penggerak 4x2 dengan bak kargo panjang dan mesin diesel 2.4L tangguh untuk distribusi & logistik.',
    price: 0,
    priceLabel: 'Hubungi Sales',
    specs: [
      ['Bentuk Fisik', '2 Pintu Single Cabin · Bak Panjang 4x2'],
      ['Ketersediaan', 'Pekanbaru & Riau']
    ],
    img: 'assets/cars/triton-sc-glx.jpg',
    kreditTab: 'triton',
    waText: 'Halo Pak Habib, saya ingin tanya harga & simulasi All New Triton SC GLX 4x2'
  },

  // ==================== 7. NIAGA: CANTER & L300 EURO 4 (3 VARIAN) ====================
  {
    id: 'canter-fe75shdx',
    category: 'niaga',
    badge: 'DP 43 JUTA',
    sub: 'MITSUBISHI FUSO NIAGA',
    name: 'Canter FE 75 SHDX',
    desc: 'Truk niaga super bertenaga andalan angkutan berat, perkebunan, sawit, dan konstruksi.',
    price: 0,
    priceLabel: 'DP Rp43.000.000',
    specs: [
      ['Angsuran (60 Bln)', 'Rp13.333.000 / bln'],
      ['Program', 'Paket Kredit Niaga']
    ],
    img: 'assets/cars/canter-fe75shdx.jpg',
    kreditTab: 'niaga',
    waText: 'Halo Pak Habib, saya ingin tanya Canter FE 75 SHDX DP 43 Juta'
  },
  {
    id: 'l300-fd',
    category: 'niaga',
    badge: 'DP 10 JUTAAN',
    sub: 'NIAGA PICKUP · FLAT DECK',
    name: 'L300 Euro 4 (L300 FD)',
    desc: 'Pickup legendaris bermesin Euro 4 lebih irit dan tangguh dengan bak datar luas.',
    price: 315600000,
    priceLabel: 'Rp315.600.000',
    specs: [
      ['Promo Uang Muka', 'DP 10 Jutaan'],
      ['Tenor 60 Bln (TDP 98,84 Jt)', 'Rp6.204.000 / bln']
    ],
    video: 'assets/video/l300-euro4.mp4',
    kreditTab: 'niaga',
    waText: 'Halo Pak Habib, saya ingin tanya L300 FD Euro 4 DP 10 Jutaan'
  },
  {
    id: 'l300-cc',
    category: 'niaga',
    badge: 'DP 10 JUTAAN',
    sub: 'NIAGA PICKUP · CAB CHASSIS',
    name: 'L300 Euro 4 (L300 CC)',
    desc: 'Varian Cab Chassis Euro 4 fleksibel untuk karoseri box aluminium, pendingin, hingga bak custom.',
    price: 0,
    priceLabel: 'DP 10 Jutaan',
    specs: [
      ['Karoseri', 'Siap Box / Bak Custom'],
      ['Harga & Simulasi', 'Hubungi Habib']
    ],
    img: 'assets/cars/l300-cc-studio.jpg',
    kreditTab: 'niaga',
    waText: 'Halo Pak Habib, saya ingin tanya L300 CC Cab Chassis Euro 4 DP 10 Jutaan'
  }
];
