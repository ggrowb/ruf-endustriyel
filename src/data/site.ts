export type Locale = 'tr' | 'en';

export interface ProductItem {
  slug: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  specs: { label: string; value: string }[];
  image: string;
}

export interface ReferencePartner {
  name: string;
  sector: string;
  country: string;
  countryEn: string;
  system: string;
  systemEn: string;
  year: string;
  monogram: string;
}

export const companyInfo = {
  name: 'Ruf Endüstriyel Sistemler',
  legalName: 'Ruf Endüstriyel Sistemler Mühendislik ve Makina San. Tic. A.Ş.',
  foundedYear: 1998,
  yearsActive: 28,
  phoneDisplay: '+90 216 555 01 94',
  phoneHref: 'tel:+902165550194',
  faxDisplay: '+90 216 555 01 95',
  email: 'info@rufendustriyel.com.tr',
  salesEmail: 'proje@rufendustriyel.com.tr',
  hrEmail: 'ik@rufendustriyel.com.tr',
  address: 'Tuzla Organize Sanayi Bölgesi, 4. Cadde No: 18, 34959 Tuzla / İstanbul',
  coordinates: '40.8912° N, 29.3784° E',
  workingHours: {
    tr: 'Pzt – Cum: 08:00 – 18:00 (GMT+3)',
    en: 'Mon – Fri: 08:00 – 18:00 (GMT+3)',
  },
  canvaBrochureUrl: 'https://www.canva.com/d/RTWCsJK2gQwNv1n',
  brochurePdfPath: '/ruf-endustriyel-katalog.pdf',
};

export const productsTr: ProductItem[] = [
  {
    slug: 'tam-otomatik-metal-kaplama-tesisleri',
    code: 'RUF-PLT-01',
    title: 'Tam Otomatik Metal Kaplama Tesisleri',
    category: 'Anahtar Teslim Tesis',
    summary:
      'Askı ve tambur hatları için PLC kontrollü, yüksek tekrarlanabilirlik sunan tam otomatik yüzey kaplama ve eloksal tesisleri.',
    specs: [
      { label: 'Kapasite', value: '450 – 2.400 m² / vardiya' },
      { label: 'Taşıyıcı Robot', value: 'Çift hızlı servo portal vinç' },
      { label: 'Standart', value: 'CE / EN ISO 12100' },
    ],
    image: '/images/hero-plant-1.jpg',
  },
  {
    slug: 'kaplama-tamburlari',
    code: 'RUF-DRM-02',
    title: 'PP-PE-PVC-St37 ve Paslanmaz Kaplama Tamburları',
    category: 'Tambur & Taşıyıcı',
    summary:
      'Kimyasal ve termal aşınmaya dayanıklı, lazer perforeli altıgen ve silindirik elektroliz kaplama tamburları.',
    specs: [
      { label: 'Gövde Malzemesi', value: 'PP-H / PVDF / AISI 316L' },
      { label: 'Yük Kapasitesi', value: '60 – 250 kg / şarj' },
      { label: 'Perforasyon', value: 'Ø 1.2 mm – Ø 6.0 mm CNC' },
    ],
    image: '/images/section-production.jpg',
  },
  {
    slug: 'kare-ve-silindir-proses-tanklari',
    code: 'RUF-TNK-03',
    title: 'PP-PE-PVC-PPS-PVDF-St37 ve Paslanmaz Kare ya da Silindir Tanklar',
    category: 'Proses Tankları',
    summary:
      'DVS 2205 normlarına göre statik hesaplamalı, çelik karkas takviyeli kimyasal banyo ve depolama tankları.',
    specs: [
      { label: 'Hacim Aralığı', value: '250 L – 45.000 L' },
      { label: 'Kaynak Tekniği', value: 'Ekstrüzyon & Alın Kaynak (DVS 2207)' },
      { label: 'Çalışma Sıcaklığı', value: '-10 °C ila +135 °C' },
    ],
    image: '/images/hero-plant-1.jpg',
  },
  {
    slug: 'ozel-amacli-endustriyel-imalatlar',
    code: 'RUF-SPC-04',
    title: 'PP-PE-PVC-PPS-PVDF ve Paslanmaz Özel Amaçlı İmalatlar',
    category: 'Özel Mühendislik',
    summary:
      'Asitleme kabinleri, kimyasal dozaj kollektörleri, özel davlumbazlar ve prosese özgü termoplastik/paslanmaz reaktörler.',
    specs: [
      { label: 'Tasarım Doğrulama', value: '3D CAD & FEM Gerilme Analizi' },
      { label: 'Sızdırmazlık', value: '%100 Kıvılcım ve Hidrostatik Test' },
      { label: 'Malzeme', value: 'PVDF / PPS / Duplex Paslanmaz' },
    ],
    image: '/images/section-design.jpg',
  },
  {
    slug: 'otomatik-tartimli-yukleme-istasyonu',
    code: 'RUF-WGH-05',
    title: 'Otomatik Tartımlı Yükleme ve Boşaltma İstasyonu',
    category: 'Malzeme Akışı',
    summary:
      'Load-cell hassasiyetli vibrasyonlu besleme, otomatik partileme ve reçeteye bağlı şarj ağırlık doğrulama ünitesi.',
    specs: [
      { label: 'Tartım Hassasiyeti', value: '±0.15 kg (OIML R60 C3)' },
      { label: 'Çevrim Süresi', value: '35 sn / şarj' },
      { label: 'Entegrasyon', value: 'ERP / MES Barkod Takibi' },
    ],
    image: '/images/section-delivery.jpg',
  },
  {
    slug: 'havalandirma-ve-gaz-yikama-unitesi',
    code: 'RUF-SCR-06',
    title: 'Havalandırma ve Gaz Yıkama (Scrubber) Ünitesi',
    category: 'Çevre & Emisyon',
    summary:
      'Asidik ve bazik proses buharlarını nötralize eden yüksek verimli dikey/yatay wet-scrubber, damla tutucu ve PP fan hatları.',
    specs: [
      { label: 'Debi Kapasitesi', value: '5.000 – 120.000 m³/saat' },
      { label: 'Yıkama Verimi', value: '> %98.5 pH Kontrollü Dozaj' },
      { label: 'Emisyon Normu', value: 'TA-Luft & SKHKKY Uyumlu' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'isitma-ve-sogutma-serpantinleri',
    code: 'RUF-HEX-07',
    title: 'Isıtma ve Soğutma Serpantinleri',
    category: 'Termal Kontrol',
    summary:
      'Agresif elektrolit banyoları için PTFE (Teflon), Titanyum Grade-2 ve AISI 316Ti plaka ile borulu ısı eşanjörleri.',
    specs: [
      { label: 'Malzeme Seçeneği', value: 'Titanyum Gr.2 / PTFE / 316Ti' },
      { label: 'Test Basıncı', value: '12 bar Pnömatik & Hidrolik' },
      { label: 'Kontrol', value: 'PID Oransal Vana Otomasyonu' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'kurutma-kazanlari',
    code: 'RUF-DRY-08',
    title: 'Santrifüj ve Sıcak Hava Sirkülasyonlu Kurutma Kazanları',
    category: 'Yüzey Sonlandırma',
    summary:
      'Leke bırakmayan homojen hava akışlı tünel kurutucular ve devir kontrollü santrifüj parça kurutma üniteleri.',
    specs: [
      { label: 'Sıcaklık Aralığı', value: '45 °C – 160 °C İzole Gövde' },
      { label: 'Enerji Tasarrufu', value: 'Isı Geri Kazanımlı Hava Perdesi' },
      { label: 'Tahrik', value: 'Frekans İnvertörlü Yumuşak Duruş' },
    ],
    image: '/images/section-production.jpg',
  },
  {
    slug: 'otomasyon-ve-scada',
    code: 'RUF-AUT-09',
    title: 'PLC Otomasyon ve SCADA İzleme Sistemleri',
    category: 'Endüstri 4.0 & Yazılım',
    summary:
      'Dinamik zaman-yol optimizasyonu (Timeway), banyo parametre kaydı, arıza teşhisi ve uzaktan izleme yazılımları.',
    specs: [
      { label: 'Kontrol Mimarisi', value: 'Siemens S7-1500 / Beckhoff IPC' },
      { label: 'Haberleşme', value: 'PROFINET / OPC-UA / Modbus TCP' },
      { label: 'İzlenebilirlik', value: 'Parti Bazlı Reçete & Akım Arşivi' },
    ],
    image: '/images/section-design.jpg',
  },
  {
    slug: 'yardimci-uniteler',
    code: 'RUF-AUX-10',
    title: 'Yardımcı Üniteler (Redresör, Filtre, Chiller vb.)',
    category: 'Yardımcı Ekipman',
    summary:
      'IGBT yüksek frekanslı redresörler, manyetik kaplinli kimyasal filtre pompaları, endüstriyel soğutma grupları ve dozaj üniteleri.',
    specs: [
      { label: 'Redresör Akımı', value: '100 A – 25.000 A (Ripple < %1)' },
      { label: 'Filtrasyon', value: '1 – 50 Mikron Kartuş / Kağıt' },
      { label: 'Koruma Sınıfı', value: 'IP65 Su / Hava Soğutmalı' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'atik-su-ve-aritma',
    code: 'RUF-WWT-11',
    title: 'Kimyasal Atık Su Arıtma ve Geri Kazanım Tesisleri',
    category: 'Çevre & Arıtma',
    summary:
      'Krom indirgeme, siyanür oksidasyonu, ağır metal çökeltme, filtre pres ve sıfır sıvı deşarj (ZLD) iyon değiştirici sistemler.',
    specs: [
      { label: 'Arıtma Rejimi', value: 'Kesikli (Batch) veya Sürekli Akış' },
      { label: 'Geri Kazanım', value: 'Deiyonize Durulama Suyu Sirkülasyonu' },
      { label: 'Otomasyon', value: 'ORP / pH / İletkenlik Tam Otomatik' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'tel-cekme-ve-yuzey-hazirlama-hatti',
    code: 'RUF-WIR-12',
    title: 'Tel Çekme ve Sürekli Yüzey Hazırlama Hattı',
    category: 'Sürekli Hatlar',
    summary:
      'Tel, şerit ve boru profiller için hat üstü ultrasonik yağ alma, asitle temizleme, fosfatlama ve bakır/çinko kaplama hatları.',
    specs: [
      { label: 'Hat Hızı', value: '15 – 180 m / dakika' },
      { label: 'Tel Sayısı', value: '1 – 32 Paralel Kanal' },
      { label: 'Sıyırma', value: 'Hava Bıçağı & Vakum Kurutma' },
    ],
    image: '/images/hero-plant-1.jpg',
  },
  {
    slug: 'montaj-devreye-alma-teknik-servis',
    code: 'RUF-SRV-13',
    title: 'Montaj, Devreye Alma, Teknik Servis ve Yedek Parça',
    category: 'Yaşam Döngüsü Desteği',
    summary:
      'Saha mekanik/elektrik kurulumu, soğuk-sıcak testler, operatör eğitimi, periyodik bakım anlaşmaları ve kritik yedek parça stoğu.',
    specs: [
      { label: 'Müdahale Süresi', value: '24 Saat Uzaktan / 48 Saat Saha' },
      { label: 'Garanti Kapsamı', value: '2 Yıl Tam Sistem Garantisi' },
      { label: 'Revizyon', value: 'Mevcut Hat Modernizasyonu & PLC Göçü' },
    ],
    image: '/images/section-delivery.jpg',
  },
];

export const productsEn: ProductItem[] = [
  {
    slug: 'tam-otomatik-metal-kaplama-tesisleri',
    code: 'RUF-PLT-01',
    title: 'Fully Automatic Metal Coating Plants',
    category: 'Turnkey Plant',
    summary:
      'PLC-controlled rack and barrel surface finishing and anodizing plants engineered for high repeatability and continuous throughput.',
    specs: [
      { label: 'Capacity', value: '450 – 2,400 m² / shift' },
      { label: 'Transporter', value: 'Dual-speed servo portal gantry' },
      { label: 'Compliance', value: 'CE / EN ISO 12100' },
    ],
    image: '/images/hero-plant-1.jpg',
  },
  {
    slug: 'kaplama-tamburlari',
    code: 'RUF-DRM-02',
    title: 'PP-PE-PVC-St37 and Stainless Coating Drums',
    category: 'Barrels & Carriers',
    summary:
      'Chemically and thermally resistant laser-perforated hexagonal and cylindrical electroplating barrels.',
    specs: [
      { label: 'Material', value: 'PP-H / PVDF / AISI 316L' },
      { label: 'Payload', value: '60 – 250 kg / batch' },
      { label: 'Perforation', value: 'Ø 1.2 mm – Ø 6.0 mm CNC' },
    ],
    image: '/images/section-production.jpg',
  },
  {
    slug: 'kare-ve-silindir-proses-tanklari',
    code: 'RUF-TNK-03',
    title: 'PP-PE-PVC-PPS-PVDF-St37 and Stainless Square or Cylindrical Tanks',
    category: 'Process Tanks',
    summary:
      'Statically calculated chemical bath and storage tanks built per DVS 2205 standards with armoured steel frames.',
    specs: [
      { label: 'Volume Range', value: '250 L – 45,000 L' },
      { label: 'Welding', value: 'Extrusion & Butt Fusion (DVS 2207)' },
      { label: 'Operating Temp', value: '-10 °C to +135 °C' },
    ],
    image: '/images/hero-plant-1.jpg',
  },
  {
    slug: 'ozel-amacli-endustriyel-imalatlar',
    code: 'RUF-SPC-04',
    title: 'PP-PE-PVC-PPS-PVDF and Stainless Custom Industrial Fabrications',
    category: 'Bespoke Engineering',
    summary:
      'Pickling cabinets, chemical dosing manifolds, exhaust hoods, and custom thermoplastic or stainless reactors.',
    specs: [
      { label: 'Validation', value: '3D CAD & FEM Stress Analysis' },
      { label: 'Integrity', value: '100% Spark & Hydrostatic Tested' },
      { label: 'Alloys & Polymers', value: 'PVDF / PPS / Duplex Stainless' },
    ],
    image: '/images/section-design.jpg',
  },
  {
    slug: 'otomatik-tartimli-yukleme-istasyonu',
    code: 'RUF-WGH-05',
    title: 'Automatic Weighing & Loading Station',
    category: 'Material Handling',
    summary:
      'Load-cell precision vibratory feeding, automated batching, and recipe-linked payload verification units.',
    specs: [
      { label: 'Accuracy', value: '±0.15 kg (OIML R60 C3)' },
      { label: 'Cycle Time', value: '35 sec / charge' },
      { label: 'Integration', value: 'ERP / MES Barcode Traceability' },
    ],
    image: '/images/section-delivery.jpg',
  },
  {
    slug: 'havalandirma-ve-gaz-yikama-unitesi',
    code: 'RUF-SCR-06',
    title: 'Ventilation and Gas Scrubbing (Scrubber) Unit',
    category: 'Emission Control',
    summary:
      'High-efficiency vertical and horizontal wet scrubbers, mist eliminators, and PP exhaust ductwork for corrosive fumes.',
    specs: [
      { label: 'Airflow', value: '5,000 – 120,000 m³/h' },
      { label: 'Scrubbing Efficiency', value: '> 98.5% pH-Controlled Dosing' },
      { label: 'Standard', value: 'TA-Luft Compliant' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'isitma-ve-sogutma-serpantinleri',
    code: 'RUF-HEX-07',
    title: 'Heating and Cooling Coils',
    category: 'Thermal Exchange',
    summary:
      'PTFE, Grade-2 Titanium, and AISI 316Ti plate and tubular heat exchangers built for aggressive electrolyte baths.',
    specs: [
      { label: 'Materials', value: 'Titanium Gr.2 / PTFE / 316Ti' },
      { label: 'Test Pressure', value: '12 bar Pneumatic & Hydraulic' },
      { label: 'Regulation', value: 'PID Modulating Valve Control' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'kurutma-kazanlari',
    code: 'RUF-DRY-08',
    title: 'Centrifugal & Hot-Air Drying Boilers',
    category: 'Surface Finishing',
    summary:
      'Spot-free recirculating hot-air tunnel dryers and inverter-driven centrifugal part dryers.',
    specs: [
      { label: 'Temperature', value: '45 °C – 160 °C Insulated Chamber' },
      { label: 'Efficiency', value: 'Heat-Recovery Air Curtain' },
      { label: 'Drive', value: 'VFD Soft-Stop Motor Control' },
    ],
    image: '/images/section-production.jpg',
  },
  {
    slug: 'otomasyon-ve-scada',
    code: 'RUF-AUT-09',
    title: 'PLC Automation & SCADA Control Systems',
    category: 'Industry 4.0 & Software',
    summary:
      'Dynamic timeway optimization, bath telemetry logging, fault diagnostics, and remote plant supervision software.',
    specs: [
      { label: 'Architecture', value: 'Siemens S7-1500 / Beckhoff IPC' },
      { label: 'Protocols', value: 'PROFINET / OPC-UA / Modbus TCP' },
      { label: 'Traceability', value: 'Batch Recipe & Ampere-Hour Logs' },
    ],
    image: '/images/section-design.jpg',
  },
  {
    slug: 'yardimci-uniteler',
    code: 'RUF-AUX-10',
    title: 'Auxiliary Units (Rectifier, Filter, Chiller, etc.)',
    category: 'Auxiliary Equipment',
    summary:
      'High-frequency IGBT rectifiers, magnetic-drive chemical filter pumps, industrial chillers, and dosing skids.',
    specs: [
      { label: 'Rectifier Output', value: '100 A – 25,000 A (Ripple < 1%)' },
      { label: 'Filtration', value: '1 – 50 Micron Cartridge / Disc' },
      { label: 'Protection', value: 'IP65 Air / Water Cooled' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'atik-su-ve-aritma',
    code: 'RUF-WWT-11',
    title: 'Wastewater Treatment & Recovery Systems',
    category: 'Environmental Systems',
    summary:
      'Chrome reduction, cyanide oxidation, heavy-metal precipitation, filter presses, and closed-loop ion-exchange rinse recovery.',
    specs: [
      { label: 'Operation', value: 'Batch or Continuous Flow' },
      { label: 'Water Reuse', value: 'Deionized Rinse Recirculation' },
      { label: 'Instrumentation', value: 'Automated ORP / pH / Conductivity' },
    ],
    image: '/images/hero-plant-2.jpg',
  },
  {
    slug: 'tel-cekme-ve-yuzey-hazirlama-hatti',
    code: 'RUF-WIR-12',
    title: 'Wire Drawing & Inline Surface Preparation Line',
    category: 'Continuous Lines',
    summary:
      'Inline ultrasonic degreasing, pickling, phosphating, and copper/zinc plating lines for wire, strip, and tube profiles.',
    specs: [
      { label: 'Line Speed', value: '15 – 180 m / min' },
      { label: 'Strands', value: '1 – 32 Parallel Channels' },
      { label: 'Drying', value: 'High-Velocity Air Knife & Vacuum' },
    ],
    image: '/images/hero-plant-1.jpg',
  },
  {
    slug: 'montaj-devreye-alma-teknik-servis',
    code: 'RUF-SRV-13',
    title: 'Installation, Commissioning, Technical Service & Spare Parts',
    category: 'Lifecycle Support',
    summary:
      'On-site mechanical and electrical erection, cold/hot commissioning, operator training, and OEM spare parts stock.',
    specs: [
      { label: 'Response SLA', value: '24h Remote / 48h On-Site' },
      { label: 'Warranty', value: '2-Year Full System Warranty' },
      { label: 'Retrofits', value: 'Line Modernization & PLC Migration' },
    ],
    image: '/images/section-delivery.jpg',
  },
];

export const referencesList: ReferencePartner[] = [
  { name: 'KRONWERK AUTOMOTIVE', sector: 'Otomotiv Bağlantı Elemanları', country: 'Almanya', countryEn: 'Germany', system: 'Çinko-Nikel Tambur & Askı Hattı', systemEn: 'Zinc-Nickel Barrel & Rack Line', year: '2025', monogram: 'KW' },
  { name: 'BALKAN AERO TEKNİK', sector: 'Havacılık & Savunma', country: 'Türkiye', countryEn: 'Turkey', system: 'Sert Eloksal & NDT Proses Tesisi', systemEn: 'Hard Anodizing & NDT Process Plant', year: '2025', monogram: 'BA' },
  { name: 'NORDSTAHL FASTENERS', sector: 'Ağır Sanayi Çelik', country: 'İsveç', countryEn: 'Sweden', system: 'Otomatik Tartımlı Fosfatlama Hattı', systemEn: 'Auto-Weighing Phosphating Line', year: '2024', monogram: 'NS' },
  { name: 'TRAKYA DÖKÜM SANAYİ', sector: 'Metalürji & Döküm', country: 'Türkiye', countryEn: 'Turkey', system: 'Gaz Yıkama Scrubber & Arıtma Tesisi', systemEn: 'Wet Gas Scrubber & Treatment Plant', year: '2024', monogram: 'TD' },
  { name: 'VELOX ELEKTROMEKANİK', sector: 'Enerji & Şalt Ekipmanları', country: 'Avusturya', countryEn: 'Austria', system: 'Gümüş & Kalay Bara Kaplama Tesisi', systemEn: 'Silver & Tin Busbar Plating Plant', year: '2023', monogram: 'VX' },
  { name: 'MARMARA HİDROLİK', sector: 'İş Makinaları & Hidrolik', country: 'Türkiye', countryEn: 'Turkey', system: 'Sert Krom Silindir Kaplama Tesisi', systemEn: 'Hard Chrome Cylinder Plating Plant', year: '2023', monogram: 'MH' },
  { name: 'DANUBE PRECISION', sector: 'Hassas Mekanik', country: 'Bulgaristan', countryEn: 'Bulgaria', system: 'PLC/SCADA Çift Portal Askı Tesisi', systemEn: 'PLC/SCADA Dual-Gantry Rack Plant', year: '2023', monogram: 'DP' },
  { name: 'ANADOLU TEL & YAY', sector: 'Tel Çekme & Yay', country: 'Türkiye', countryEn: 'Turkey', system: '24 Telli Sürekli Yüzey Hazırlama Hattı', systemEn: '24-Strand Inline Wire Surface Line', year: '2022', monogram: 'AT' },
  { name: 'HELVETIA VALVES AG', sector: 'Akışkan Kontrol', country: 'İsviçre', countryEn: 'Switzerland', system: 'Paslanmaz Elektropolisaj & Pasivasyon', systemEn: 'Stainless Electropolishing & Passivation', year: '2022', monogram: 'HV' },
  { name: 'EGE ARMATÜR GRUP', sector: 'Yapı & Sıhhi Tesisat', country: 'Türkiye', countryEn: 'Turkey', system: 'Bakır-Nikel-Krom Tam Otomatik Tesis', systemEn: 'Copper-Nickel-Chrome Automated Plant', year: '2021', monogram: 'EA' },
];

export const heroSlidesTr = [
  {
    id: '01',
    tag: 'TAM OTOMATİK YÜZEY İŞLEM HATTI',
    title: 'Hassas Yüzey Kaplama ve Otomasyon Tesisleri',
    caption: 'Tuzla Mühendislik Üretimi — Yüksek korozyon dayanımlı tam otomatik askı ve tambur kaplama hatları.',
    metric: '±0.2 sn Portal Konumlama',
    image: '/images/hero-plant-1.jpg',
    alt: 'Ruf Endüstriyel Sistemler tam otomatik metal kaplama tesisi ve portal robot hattı',
  },
  {
    id: '02',
    tag: 'ÇEVRE & EMİSYON MÜHENDİSLİĞİ',
    title: 'Kapalı Çevrim Gaz Yıkama ve Kimyasal Arıtma',
    caption: 'TA-Luft emisyon kriterlerine uyumlu yüksek verimli scrubber, havalandırma ve sıfır deşarj geri kazanım üniteleri.',
    metric: '> %98.5 Emisyon Tutma Verimi',
    image: '/images/hero-plant-2.jpg',
    alt: 'Endüstriyel gaz yıkama scrubber ünitesi ve paslanmaz proses borulama sistemi',
  },
  {
    id: '03',
    tag: '3D CAD & SİMÜLASYON',
    title: 'Dijital İkiz Destekli Proses Tasarımı',
    caption: 'DVS 2205 statik tank hesapları, akışkan dinamiği ve dinamik Timeway kapasite simülasyonu ile sıfır hata payı.',
    metric: 'DVS 2205 / EN 12100 Normu',
    image: '/images/section-design.jpg',
    alt: '3D CAD mühendislik iş istasyonunda otomatik kaplama hattı tasarımı',
  },
  {
    id: '04',
    tag: 'ANAHTAR TESLİM KURULUM',
    title: 'Global Saha Montajı ve SCADA Devreye Alma',
    caption: 'Mekanik kurulumdan PLC/SCADA entegrasyonuna kadar tek merkezden yönetilen anahtar teslim endüstriyel projeler.',
    metric: '18 Ülkede Aktif Tesis',
    image: '/images/section-delivery.jpg',
    alt: 'Endüstriyel tesis kurulumu ve PLC otomasyon panosu devreye alma çalışması',
  },
];

export const heroSlidesEn = [
  {
    id: '01',
    tag: 'AUTOMATED SURFACE FINISHING',
    title: 'Precision Metal Coating & Turnkey Automation Plants',
    caption: 'Engineered in Istanbul — High-throughput automated rack and barrel electroplating and anodizing lines.',
    metric: '±0.2s Servo Gantry Positioning',
    image: '/images/hero-plant-1.jpg',
    alt: 'Ruf Endustriyel Sistemler automated metal coating plant and overhead gantry crane',
  },
  {
    id: '02',
    tag: 'ENVIRONMENTAL & EMISSION SYSTEMS',
    title: 'Closed-Loop Wet Scrubbers & Chemical Recovery',
    caption: 'TA-Luft compliant fume extraction, gas scrubbing towers, and automated zero-liquid-discharge wastewater systems.',
    metric: '> 98.5% Fume Neutralization',
    image: '/images/hero-plant-2.jpg',
    alt: 'Industrial gas scrubbing unit and stainless process piping manifold',
  },
  {
    id: '03',
    tag: '3D CAD & PROCESS SIMULATION',
    title: 'Digital-Twin Validated Plant Engineering',
    caption: 'DVS 2205 structural tank calculations, CFD airflow modeling, and dynamic Timeway throughput simulation.',
    metric: 'DVS 2205 / EN 12100 Certified',
    image: '/images/section-design.jpg',
    alt: '3D CAD engineering workstation displaying automated tank line schematics',
  },
  {
    id: '04',
    tag: 'TURNKEY COMMISSIONING',
    title: 'Global Erection & PLC/SCADA Commissioning',
    caption: 'Single-source responsibility from heavy workshop fabrication to on-site commissioning and 2-year full warranty.',
    metric: 'Active Plants Across 18 Countries',
    image: '/images/section-delivery.jpg',
    alt: 'Engineers commissioning an automated industrial surface treatment line',
  },
];
