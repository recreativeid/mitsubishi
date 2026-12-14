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
    desc: 'Varian terbaru MY 26 dengan penggerak 4x4 dan layar Head Unit premium 12 inci.',
    price: 807000000,
    priceLabel: 'Rp807.000.000',
    specs: [
      ['Status', 'Baru Rilis Harga (MY 26)'],
      ['Head Unit', '12 Inch Premium Display']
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
    desc: 'Varian terbaru MY 26 penggerak 4x4 dilengkapi Head Unit 8 inci dan fitur keselamatan lengkap.',
    price: 802000000,
    priceLabel: 'Rp802.000.000',
    specs: [
      ['Status', 'Baru Rilis Harga (MY 26)'],
      ['Head Unit', '8 Inch Display']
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
    desc: 'All New Pajero Sport MY 26 Dakar 4x2 dengan pembaruan layar Head Unit 12 inci modern.',
    price: 707500000,
    priceLabel: 'Rp707.500.000',
    specs: [
      ['Status', 'Baru Rilis Harga (MY 26)'],
      ['Head Unit', '12 Inch Premium Display']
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
    desc: 'All New Pajero Sport MY 26 Dakar 4x2 dengan Head Unit 8 inci dan performa diesel bertenaga.',
    price: 702500000,
    priceLabel: 'Rp702.500.000',
    specs: [
      ['Status', 'Baru Rilis Harga (MY 26)'],
      ['Head Unit', '8 Inch Display']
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
    desc: 'SUV 4x4 transmisi manual tangguh untuk operasional perkebunan, proyek, dan medan berat.',
    price: 650000000,
    priceLabel: 'Rp650.000.000',
    specs: [
      ['Bunga Ringan 59 Bln', 'Rp11.227.000 / bln'],
      ['TDP Mulai', 'Rp153.077.000']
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
    desc: 'Kenyamanan transmisi otomatis dan karakter gagah Pajero Sport dengan harga lebih terjangkau.',
    price: 637000000,
    priceLabel: 'Rp637.000.000',
    specs: [
      ['Bunga Ringan 59 Bln', 'Rp11.003.000 / bln'],
      ['TDP Mulai', 'Rp150.097.000']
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
    desc: 'Edisi spesial perayaan 55 tahun Mitsubishi Indonesia dengan sentuhan eksklusif premium.',
    price: 528500000,
    priceLabel: 'Rp528.500.000',
    specs: [
      ['Angsuran 71 Bln', 'Rp8.449.000 / bln'],
      ['TDP Mulai', 'Rp124.571.000']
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
    desc: 'Varian tertinggi dengan fitur hiburan, kenyamanan kabin, dan keselamatan paling lengkap.',
    price: 523000000,
    priceLabel: 'Rp523.000.000',
    specs: [
      ['Angsuran 71 Bln', 'Rp8.361.000 / bln'],
      ['TDP Mulai', 'Rp123.317.000']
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
    desc: 'Keseimbangan ideal antara kemewahan interior, teknologi pintar, dan performa SUV keluarga.',
    price: 492000000,
    priceLabel: 'Rp492.000.000',
    specs: [
      ['Angsuran 71 Bln', 'Rp7.878.000 / bln'],
      ['TDP Mulai', 'Rp116.262.000']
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
    desc: 'Desain SUV modern dengan ruang kabin lega dan fitur fungsional untuk keluarga aktif.',
    price: 435000000,
    priceLabel: 'Rp435.000.000',
    specs: [
      ['Angsuran 71 Bln', 'Rp6.990.000 / bln'],
      ['TDP Mulai', 'Rp103.290.000']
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
    desc: 'Pintu masuk SUV keluarga 7 penumpang dengan nilai terbaik dan kenyamanan khas Mitsubishi.',
    price: 406000000,
    priceLabel: 'Rp406.000.000',
    specs: [
      ['Angsuran 71 Bln', 'Rp6.536.000 / bln'],
      ['TDP Mulai', 'Rp96.688.000']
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
    desc: 'Compact SUV elektrifikasi Hybrid dengan efisiensi BBM tinggi dan akselerasi responsif.',
    price: 447000000,
    priceLabel: 'Rp447.000.000',
    specs: [
      ['DP 10% · Tenor 71 Bln', 'Rp7.834.000 / bln'],
      ['TDP Mulai', 'Rp61.977.200']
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
    desc: 'Dilengkapi audio Dynamic Sound Yamaha Premium, 4 Drive Mode, dan fitur keselamatan modern.',
    price: 402000000,
    priceLabel: 'Rp402.000.000',
    specs: [
      ['DP 10% · Tenor 71 Bln', 'Rp7.068.000 / bln'],
      ['TDP Mulai', 'Rp56.171.800']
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
    desc: 'Tampilan eksterior futuristik dan ground clearance terbaik di kelas Compact SUV urban.',
    price: 390000000,
    priceLabel: 'Rp390.000.000',
    specs: [
      ['DP 10% · Tenor 71 Bln', 'Rp6.858.000 / bln'],
      ['TDP Mulai', 'Rp58.439.100']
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
    desc: 'Tipe tertinggi New Xpander dengan kabin senyap, transmisi CVT halus, dan fitur terlengkap.',
    price: 401500000,
    priceLabel: 'Rp401.500.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp6.706.000 / bln'],
      ['TDP Mulai', 'Rp115.949.000']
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
    desc: 'Fitur unggulan tipe Ultimate dengan keandalan dan kontrol penuh transmisi manual.',
    price: 376000000,
    priceLabel: 'Rp376.000.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp6.281.000 / bln'],
      ['TDP Mulai', 'Rp112.528.000']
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
    desc: 'Pilihan MPV keluarga favorit dengan kenyamanan CVT dan promo bunga spesial.',
    price: 352500000,
    priceLabel: 'Rp352.500.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp5.889.000 / bln'],
      ['TDP Mulai', 'Rp105.749.000']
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
    desc: 'MPV keluarga bertenaga dan hemat bahan bakar dengan paket bunga 0% 1 tahun DP 30%.',
    price: 340500000,
    priceLabel: 'Rp340.500.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp5.689.000 / bln'],
      ['TDP Mulai', 'Rp102.287.000']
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
    desc: 'Kenyamanan transmisi otomatis CVT dengan cicilan paling ringan untuk mobilitas harian.',
    price: 337000000,
    priceLabel: 'Rp337.000.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp5.631.000 / bln'],
      ['TDP Mulai', 'Rp101.277.000']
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
    desc: 'Varian MPV paling ekonomis dengan kabin 7 penumpang lega dan perawatan terjangkau.',
    price: 327000000,
    priceLabel: 'Rp327.000.000',
    specs: [
      ['Angsuran 59 Bln', 'Rp5.464.000 / bln'],
      ['TDP Mulai', 'Rp98.392.000']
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
    desc: 'Flagship Double Cabin dengan fitur keselamatan & kenyamanan tertinggi di kelasnya.',
    price: 646500000,
    priceLabel: 'Rp646.500.000',
    specs: [
      ['ADDB Bayar I', 'Rp133.400.000'],
      ['Angsuran (84 Bln)', 'Rp11.569.000 / bln']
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
    desc: 'Perpaduan tampilan gagah, kabin nyaman, dan performa off-road andal.',
    price: 619000000,
    priceLabel: 'Rp619.000.000',
    specs: [
      ['ADDB Bayar I', 'Rp127.900.000'],
      ['Angsuran (84 Bln)', 'Rp11.078.000 / bln']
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
    desc: 'Double Cabin serbaguna untuk kebutuhan fleet operasional perusahaan & lapangan.',
    price: 553000000,
    priceLabel: 'Rp553.000.000',
    specs: [
      ['ADDB Bayar I', 'Rp114.700.000'],
      ['Angsuran (84 Bln)', 'Rp9.955.000 / bln']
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
    desc: 'Varian pekerja keras untuk medan berat tambang, sawit, dan proyek infrastruktur.',
    price: 540000000,
    priceLabel: 'Rp540.000.000',
    specs: [
      ['ADDB Bayar I', 'Rp112.100.000'],
      ['Angsuran (60 Bln)', 'Rp10.886.000 / bln']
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
    desc: 'Bak muatan ekstra luas dengan penggerak 4x4 tangguh di jalur ekstrem.',
    price: 504800000,
    priceLabel: 'Rp504.800.000',
    specs: [
      ['TDP (12–48 Bln)', 'Rp127.200.000'],
      ['Angsuran (60 Bln)', 'Rp9.978.000 / bln']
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
    desc: 'Single Cabin 4x2 efisien dan bertenaga untuk logistik bisnis & distribusi.',
    price: 0,
    priceLabel: 'Hubungi Sales',
    specs: [
      ['Penggerak', '4x2 M/T Niaga'],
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
