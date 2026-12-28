import {
  samplePortrait,
  sampleProduct,
  sampleSketch,
  sampleFashion,
} from './sampleAssets';

export const SAMPLE_ASSET_MAP = {
  '/samples/portrait.jpg': samplePortrait,
  '/samples/product.jpg': sampleProduct,
  '/samples/sketch.jpg': sampleSketch,
  '/samples/fashion.jpg': sampleFashion,
};

export const CATEGORIES = [
  { id: 'foto-studio', label: 'FOTO STUDIO & PRO', icon: 'Camera' },
  { id: 'kenangan-kreatif', label: 'KENANGAN & KREATIF', icon: 'Sparkles' },
  { id: 'produk-marketing', label: 'PRODUK & MARKETING', icon: 'Megaphone' },
  { id: 'ai-generator', label: 'AI GENERATOR', icon: 'Wand2' },
  { id: 'super-produk', label: 'SUPER PRODUK STUDIO', icon: 'Shirt' },
  { id: 'edit-manipulasi', label: 'EDIT & MANIPULASI', icon: 'SlidersHorizontal' },
  { id: 'video-motion', label: 'VIDEO AI & MOTION', icon: 'Clapperboard', isNewCategory: true },
];

export const AI_ENGINES = [
  { id: 'karsa-local', name: 'Karsa Engine v6.2 (Instan)', badge: 'GRATIS', type: 'local' },
  { id: 'nano-banana-pro', name: 'Nano Banana Pro', badge: 'TERBARU', type: 'hybrid' },
  { id: 'gpt-image-2', name: 'GPT Image 2', badge: 'HD', type: 'hybrid' },
  { id: 'seedream-4', name: 'Seedream 4.0', badge: 'REALISTIS', type: 'hybrid' },
  { id: 'grok-image', name: 'Grok Image Studio', badge: 'CEPAT', type: 'hybrid' },
];

export const RATIO_OPTIONS = ['3:4', '1:1', '4:5', '9:16', '16:9'];
export const DEFAULT_BG_PRESETS = ['Auto', 'Studio Putih', 'Studio Premium', 'Kantor Profesional', 'Outdoor Natural'];
export const DEFAULT_STYLES = ['Realistis', 'Editorial DSLR', '3D Render', 'Anime'];

const rawFeatures = [
  // 1. FOTO STUDIO & PRO (9)
  {
    id: 'pas-foto-warna',
    name: 'Pas Foto Warna',
    categoryId: 'foto-studio',
    featured: true,
    sampleImage: samplePortrait,
    description: 'Buat pas foto resmi berlatar merah atau biru lengkap dengan jas/kemeja rapi sekelas studio.',
    tips: [
      'Gunakan foto wajah menghadap lurus ke kamera dengan pencahayaan merata',
      'Pilih latar Merah (tahun lahir ganjil / KTP) atau Biru (tahun genap / ijazah / paspor)'
    ],
    bgPresets: ['Merah Pas Foto', 'Biru Pas Foto', 'Studio Putih', 'Abu-abu Resmi'],
    styleModes: ['Realistis Resmi', 'Kemeja Putih + Dasi', 'Jas Hitam Formal'],
    processorMode: 'pas-foto',
  },
  {
    id: 'headshot-studio',
    name: 'Professional Headshot Studio',
    categoryId: 'foto-studio',
    featured: true,
    sampleImage: samplePortrait,
    description: 'Ubah foto selfie biasa menjadi foto profil LinkedIn & korporat bergaya kamera DSLR.',
    tips: [
      'Pastikan wajah tidak tertutup rambut atau aksesori berlebih',
      'Pilih Studio Premium atau Kantor Profesional untuk nuansa eksekutif'
    ],
    bgPresets: ['Auto', 'Studio Putih', 'Studio Premium', 'Kantor Profesional', 'Outdoor Natural'],
    styleModes: ['Realistis', 'Editorial DSLR', 'Warm Corporate'],
    processorMode: 'portrait-studio',
  },
  {
    id: 'foto-maternity',
    name: 'Foto Maternity Studio',
    categoryId: 'foto-studio',
    featured: true,
    sampleImage: sampleFashion,
    description: 'Potret kehamilan elegan dengan gaun studio lembut dan pencahayaan golden hour.',
    tips: [
      'Upload foto seluruh badan atau setengah badan dengan pose santai',
      'Deskripsikan warna gaun dan nuansa bunga di kolom keinginan'
    ],
    processorMode: 'warm-editorial',
  },
  {
    id: 'foto-profesi-anak',
    name: 'Foto Profesi Anak',
    categoryId: 'foto-studio',
    sampleImage: samplePortrait,
    description: 'Wujudkan foto anak memakai seragam dokter, pilot, astronot, pemadam, atau chef.',
    tips: [
      'Gunakan foto wajah anak yang tersenyum jelas',
      'Tuliskan profesi impian di kolom keinginan (misal: Pilot Garuda / Dokter Anak)'
    ],
    processorMode: 'portrait-studio',
  },
  {
    id: 'foto-umrah-haji',
    name: 'Foto Umrah / Haji',
    categoryId: 'foto-studio',
    featured: true,
    sampleImage: sampleFashion,
    description: 'Potret bernuansa Islami di pelataran Masjidil Haram atau Masjid Nabawi dengan pakaian ihram/gamis putih.',
    tips: [
      'Gunakan foto wajah jelas menghadap depan atau serong 30 derajat',
      'Pilih pencahayaan pagi cerah atau senja keemasan'
    ],
    bgPresets: ['Masjidil Haram', 'Masjid Nabawi', 'Studio Putih Bersih'],
    processorMode: 'warm-editorial',
  },
  {
    id: 'foto-wisuda-ai',
    name: 'Foto Wisuda AI',
    categoryId: 'foto-studio',
    featured: true,
    sampleImage: samplePortrait,
    description: 'Ciptakan foto wisuda mengenakan toga & selempang cumlaude dengan latar studio klasik.',
    tips: [
      'Upload foto wajah formal atau semi-formal',
      'Tuliskan warna selempang atau tema studio kayu klasik'
    ],
    processorMode: 'portrait-studio',
  },
  {
    id: 'kisah-prewedding',
    name: 'Kisah Prewedding',
    categoryId: 'foto-studio',
    featured: true,
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Pasangan (Opsional)',
    sampleImage: sampleFashion,
    description: 'Gabungkan atau ubah foto pasangan menjadi tema prewedding indoor/outdoor sinematik.',
    tips: [
      'Upload foto Anda dan pasangan dengan arah cahaya serupa',
      'Pilih konsep Adat Jawa/Sunda, Minimalis Putih, atau Pantai Senja'
    ],
    processorMode: 'warm-editorial',
  },
  {
    id: 'wedding-photo',
    name: 'Wedding Photo',
    categoryId: 'foto-studio',
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Pasangan (Opsional)',
    sampleImage: sampleFashion,
    description: 'Potret pernikahan mewah bergaya modern, adat Nusantara, atau taman bunga romantis.',
    tips: [
      'Gunakan foto close-up atau setengah badan yang tajam',
      'Tuliskan detail busana pengantin yang diinginkan'
    ],
    processorMode: 'warm-editorial',
  },
  {
    id: 'foto-bayi-newborn',
    name: 'Foto Bayi & Newborn',
    categoryId: 'foto-studio',
    isNew: true,
    sampleImage: samplePortrait,
    description: 'Konsep foto bayi baru lahir di keranjang rajut lembut tanpa perlu keluar rumah.',
    tips: [
      'Gunakan foto bayi saat tidur atau tersenyum dengan cahaya alami',
      'Pilih palet pastel lembut agar tampak hangat'
    ],
    processorMode: 'warm-editorial',
  },

  // 2. KENANGAN & KREATIF (10)
  {
    id: 'family-photo',
    name: 'Family Photo Generator',
    categoryId: 'kenangan-kreatif',
    featured: true,
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Anggota Keluarga Lain (Opsional)',
    sampleImage: samplePortrait,
    description: 'Satukan foto anggota keluarga dalam satu bingkai foto studio Lebaran atau liburan hangat.',
    tips: [
      'Pastikan setiap wajah terlihat jelas dan tidak terpotong',
      'Cocok untuk foto keluarga besar yang sulit berkumpul bersamaan'
    ],
    processorMode: 'warm-editorial',
  },
  {
    id: 'foto-bareng-artis',
    name: 'Foto Bareng Artis',
    categoryId: 'kenangan-kreatif',
    featured: true,
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Idola / Referensi (Opsional)',
    sampleImage: samplePortrait,
    description: 'Buat selfie atau foto studio realistis bersama tokoh idola dengan pencahayaan menyatu.',
    tips: [
      'Upload foto selfie Anda dengan pencahayaan setara',
      'Sebutkan suasana (backstage konser, karpet merah, kafe santai)'
    ],
    processorMode: 'portrait-studio',
  },
  {
    id: 'foto-kolase',
    name: 'Foto Kolase',
    categoryId: 'kenangan-kreatif',
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Tambahan (Opsional)',
    sampleImage: sampleFashion,
    description: 'Susun momen favorit menjadi kolase estetik bergaya polaroid, majalah, atau scrapbook.',
    tips: [
      'Pilih rasio 4:5 untuk Instagram feed atau 9:16 untuk Story',
      'Tambahkan teks kecil kenangan di kolom keinginan'
    ],
    processorMode: 'collage',
  },
  {
    id: 'gabung-foto',
    name: 'Gabung Foto',
    categoryId: 'kenangan-kreatif',
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Kedua *',
    sampleImage: samplePortrait,
    description: 'Gabungkan dua foto terpisah menjadi satu adegan alami dengan bayangan dan tone warna serasi.',
    tips: [
      'Upload dua foto dengan sudut pandang yang seimbang',
      'Jelaskan posisi dan latar belakang penyatuan'
    ],
    processorMode: 'merge-photo',
  },
  {
    id: 'karikatur-art',
    name: 'Karikatur & Art',
    categoryId: 'kenangan-kreatif',
    featured: true,
    sampleImage: samplePortrait,
    description: 'Ubah foto potret menjadi ilustrasi karikatur ekspresif, lukisan cat minyak, atau gaya anime.',
    tips: [
      'Pilih gaya Anime, Lukisan Cat Air, atau Karikatur Editorial',
      'Foto dengan ekspresi ceria menghasilkan karikatur paling hidup'
    ],
    styleModes: ['Karikatur 3D', 'Anime Ghibli', 'Cat Minyak Klasik', 'Line Art'],
    processorMode: 'art-stylize',
  },
  {
    id: 'miniatur-diorama',
    name: 'Miniatur Diorama',
    categoryId: 'kenangan-kreatif',
    featured: true,
    sampleImage: sampleProduct,
    description: 'Sulap foto hewan peliharaan, orang, atau benda menjadi figur diorama mini & versi boneka.',
    tips: [
      'Gunakan foto objek utama yang utuh dari ujung kepala sampai kaki',
      'Coba mode "Versi Boneka" atau "Tilt-Shift Diorama Kota"'
    ],
    styleModes: ['Diorama Miniatur', 'Versi Boneka Plush', 'Action Figure Box'],
    processorMode: 'diorama',
  },
  {
    id: 'potret-cinta',
    name: 'Potret Cinta',
    categoryId: 'kenangan-kreatif',
    sampleImage: sampleFashion,
    description: 'Foto romantis berbalut cahaya lembut senja, cocok untuk hadiah anniversary atau cetak kanvas.',
    tips: [
      'Upload foto close-up dengan senyum natural',
      'Pilih latar Golden Hour atau Studio Hangat'
    ],
    processorMode: 'warm-editorial',
  },
  {
    id: 'foto-tempo-dulu',
    name: 'Foto Tempo Dulu',
    categoryId: 'kenangan-kreatif',
    isNew: true,
    sampleImage: samplePortrait,
    description: 'Hadirkan nuansa nostalgia Indonesia era 70-an, 80-an, atau 90-an lengkap dengan grain film analog.',
    tips: [
      'Cocok untuk foto potret kasual maupun bersama keluarga',
      'Pilih era 1970s Sepia, 1980s Kodak Film, atau 1990s Polaroid'
    ],
    styleModes: ['Film 1980s', 'Sepia 1960s', 'Disposable Cam 90s'],
    processorMode: 'vintage',
  },
  {
    id: 'filter-umur',
    name: 'Filter Umur',
    categoryId: 'kenangan-kreatif',
    isNew: true,
    sampleImage: samplePortrait,
    description: 'Lihat simulasi wajah di masa muda atau masa tua dengan detail tekstur kulit realistis.',
    tips: [
      'Gunakan foto wajah tanpa kacamata hitam dan pencahayaan jelas',
      'Pilih target usia: Anak-anak, Remaja, 40-an, atau Lansia Bijak'
    ],
    styleModes: ['Masa Kecil', 'Usia 30-an', 'Usia 65+'],
    processorMode: 'portrait-studio',
  },
  {
    id: 'barbershop-ai',
    name: 'Barbershop & Gaya Rambut AI',
    categoryId: 'kenangan-kreatif',
    isNew: true,
    sampleImage: samplePortrait,
    description: 'Coba puluhan model potongan & warna rambut sebelum benar-benar memotong di barbershop/salon.',
    tips: [
      'Upload foto menghadap depan dengan rambut terlihat utuh',
      'Tuliskan model rambut (French Crop, Two Block, Wolf Cut, Ash Brown)'
    ],
    styleModes: ['French Crop', 'Two Block Korea', 'Classic Pompadour', 'Layered Bob'],
    processorMode: 'portrait-studio',
  },

  // 3. PRODUK & MARKETING (11)
  {
    id: 'banner-iklan',
    name: 'Banner Iklan',
    categoryId: 'produk-marketing',
    featured: true,
    hasTitleInputs: true,
    hasLogoUpload: true,
    sampleImage: sampleProduct,
    description: 'Buat poster & banner iklan siap posting lengkap dengan Judul Besar, Subteks, dan Logo PNG.',
    tips: [
      'Isi Judul Besar singkat maksimal 4–6 kata agar terbaca jelas di HP',
      'Unggah Logo PNG transparan (opsional) untuk penempatan otomatis'
    ],
    bgPresets: ['Studio Premium', 'Gradien Hangat', 'Kafe Minimalis', 'Modern Dark'],
    processorMode: 'banner',
  },
  {
    id: 'photoshoot-produk',
    name: 'Photoshoot Produk',
    categoryId: 'produk-marketing',
    featured: true,
    sampleImage: sampleProduct,
    description: 'Ubah foto produk seadanya dari meja rumah menjadi foto iklan komersial berlatar studio mewah.',
    tips: [
      'Foto produk dari sudut sejajar atau 45 derajat dengan cahaya cukup',
      'Coba deskripsi latar spesifik seperti "dinding cream, lantai kayu, daun monstera"'
    ],
    bgPresets: ['Auto', 'Dinding Cream + Monstera', 'Meja Marmer Mewah', 'Studio Putih'],
    processorMode: 'product-studio',
  },
  {
    id: 'food-photography',
    name: 'Food Photography',
    categoryId: 'produk-marketing',
    isNew: true,
    featured: true,
    sampleImage: sampleProduct,
    description: 'Tingkatkan kelezatan foto makanan & minuman UMKM dengan efek uap hangat dan lighting resto.',
    tips: [
      'Pastikan hidangan terlihat utuh di dalam piring/kemasan',
      'Pilih nuansa Meja Kayu Kafe, Restoran Jepang, atau Flat Lay Cerah'
    ],
    processorMode: 'product-studio',
  },
  {
    id: 'cipta-logo',
    name: 'Cipta Logo',
    categoryId: 'produk-marketing',
    featured: true,
    hasTitleInputs: true,
    requiresUpload: false,
    sampleImage: sampleProduct,
    description: 'Rancang logo brand minimalis, modern, atau emblem UMKM dari deskripsi nama usaha Anda.',
    tips: [
      'Masukkan nama brand di Judul Besar dan tagline di Teks Kecil',
      'Pilih gaya Minimalis Vektor, Monogram Mewah, atau Emblem Kopi'
    ],
    styleModes: ['Minimalis Modern', 'Emblem Vintage', '3D Ikonik'],
    processorMode: 'logo-maker',
  },
  {
    id: 'cipta-mascot',
    name: 'Cipta Mascot',
    categoryId: 'produk-marketing',
    isNew: true,
    hasTitleInputs: true,
    requiresUpload: false,
    sampleImage: sampleProduct,
    description: 'Buat karakter maskot brand 3D yang ramah untuk stiker WhatsApp, kemasan, dan media sosial.',
    tips: [
      'Deskripsikan karakter hewan/objek dan warna utama brand Anda',
      'Cocok untuk F&B, skincare, dan brand kreatif anak muda'
    ],
    styleModes: ['3D Pixar Cute', 'Flat Vector', 'Chibi Sticker'],
    processorMode: 'art-stylize',
  },
  {
    id: 'mockup-studio',
    name: 'Mockup Studio',
    categoryId: 'produk-marketing',
    featured: true,
    sampleImage: sampleProduct,
    description: 'Tempelkan desain Anda ke kaos, totebag, mug, kemasan pouch, hingga layar laptop/HP secara realistis.',
    tips: [
      'Upload desain logo atau artwork berlatar polos/transparan',
      'Pilih media mockup di kolom keinginan'
    ],
    styleModes: ['Kaos Oversize', 'Botol Kemasan', 'Layar Laptop & HP', 'Totebag Kanvas'],
    processorMode: 'mockup',
  },
  {
    id: 'thumbnail-viral',
    name: 'Thumbnail YouTube & TikTok',
    categoryId: 'produk-marketing',
    isNew: true,
    hasTitleInputs: true,
    sampleImage: samplePortrait,
    description: 'Desain thumbnail kontras tinggi dengan ekspresi wajah menonjol dan teks hook yang mengundang klik.',
    tips: [
      'Gunakan foto ekspresi terkejut, antusias, atau menunjuk produk',
      'Pilih rasio 16:9 untuk YouTube atau 9:16 untuk cover TikTok/Reels'
    ],
    processorMode: 'banner',
  },
  {
    id: 'infografis-produk',
    name: 'Infografis Produk',
    categoryId: 'produk-marketing',
    isNew: true,
    hasTitleInputs: true,
    sampleImage: sampleProduct,
    description: 'Tampilkan keunggulan produk dengan layout poin spesifikasi rapi untuk slide Shopee/Tokopedia.',
    tips: [
      'Isi Judul Besar dengan nama produk dan Teks Kecil untuk 2–3 keunggulan utama',
      'Sangat efektif meningkatkan konversi halaman produk marketplace'
    ],
    processorMode: 'banner',
  },
  {
    id: 'cover-buku',
    name: 'Buat Cover Buku & E-Book',
    categoryId: 'produk-marketing',
    isNew: true,
    hasTitleInputs: true,
    requiresUpload: false,
    sampleImage: '/samples/sketch.jpg',
    description: 'Hasilkan sampul buku, novel, atau e-book digital profesional dalam hitungan detik.',
    tips: [
      'Isi Judul Buku dan Nama Penulis di kolom input',
      'Pilih genre: Bisnis Modern, Novel Fiksi, atau Panduan Minimalis'
    ],
    processorMode: 'banner',
  },
  {
    id: 'desain-undangan',
    name: 'Desain Undangan Digital',
    categoryId: 'produk-marketing',
    isNew: true,
    hasTitleInputs: true,
    sampleImage: sampleFashion,
    description: 'Template undangan pernikahan, khitanan, atau acara spesial bergaya floral & tipografi elegan.',
    tips: [
      'Isi nama kedua mempelai atau judul acara di Judul Besar',
      'Tambahkan tanggal & lokasi singkat pada Teks Kecil'
    ],
    processorMode: 'banner',
  },
  {
    id: 'pov-selfie-tangan',
    name: 'POV Selfie & POV Tangan',
    categoryId: 'produk-marketing',
    featured: true,
    sampleImage: sampleProduct,
    description: 'Buat foto sudut pandang tangan memegang produk (POV Tangan) atau POV selfie autentik untuk UGC.',
    tips: [
      'Unggah foto produk atau botol minuman yang jelas',
      'Sangat ampuh untuk konten review organik TikTok & Instagram'
    ],
    styleModes: ['POV Tangan di Kafe', 'POV Tangan Outdoor', 'POV Selfie Cermin'],
    processorMode: 'product-studio',
  },

  // 4. AI GENERATOR (5)
  {
    id: 'text-to-gambar',
    name: 'Text to Gambar',
    categoryId: 'ai-generator',
    featured: true,
    requiresUpload: false,
    sampleImage: '/samples/sketch.jpg',
    description: 'Ubah imajinasi dan deskripsi teks menjadi karya visual realistis, ilustrasi, atau fotografi sinematik.',
    tips: [
      'Tulis subjek, latar, pencahayaan, dan gaya kamera secara ringkas',
      'Anda tetap bisa mengunggah gambar referensi (opsional) untuk meniru komposisi'
    ],
    processorMode: 'text-to-image',
  },
  {
    id: 'sketsa-to-gambar',
    name: 'Sketsa to Gambar',
    categoryId: 'ai-generator',
    featured: true,
    sampleImage: '/samples/sketch.jpg',
    uploadLabel: 'Unggah Sketsa *',
    description: 'Konversi coretan pensil atau sketsa arsitektur tangan menjadi render foto realistis berwarna.',
    tips: [
      'Pastikan garis sketsa hitam di atas kertas putih terlihat kontras',
      'Pilih tujuan Realistis Arsitektur atau Anime/Ilustrasi'
    ],
    styleModes: ['Realistis Arsitektur', 'Render Interior 3D', 'Ilustrasi Berwarna'],
    processorMode: 'sketch-render',
  },
  {
    id: 'desain-rumah',
    name: 'Desain Rumah & Interior',
    categoryId: 'ai-generator',
    featured: true,
    sampleImage: '/samples/sketch.jpg',
    description: 'Visualisasikan renovasi fasad rumah, ruang tamu Japandi, atau dapur minimalis dari foto ruangan.',
    tips: [
      'Foto ruangan atau tampak depan rumah dengan sudut lebar',
      'Tuliskan konsep impian (Tropis Minimalis, Japandi Kayu, Industrial)'
    ],
    styleModes: ['Tropis Minimalis', 'Japandi Hangat', 'Modern Kontemporer'],
    processorMode: 'sketch-render',
  },
  {
    id: '3d-isometric',
    name: '3D Isometric Studio',
    categoryId: 'ai-generator',
    isNew: true,
    requiresUpload: false,
    sampleImage: '/samples/sketch.jpg',
    description: 'Generate ilustrasi ruangan, toko, atau ikon bisnis 3D Isometric bergaya clean render.',
    tips: [
      'Cocok untuk visual presentasi pitch deck, landing page, dan infografis',
      'Deskripsikan tema miniatur (Kafe Kopi, Studio Kreatif, Toko Kue)'
    ],
    processorMode: 'diorama',
  },
  {
    id: 'custom-tool-builder',
    name: 'Buat Fitur AI Kustom',
    categoryId: 'ai-generator',
    isNew: true,
    requiresUpload: false,
    isBuilder: true,
    sampleImage: sampleProduct,
    description: 'Rancang sendiri fitur AI baru sesuai workflow bisnismu dan simpan otomatis ke navigasi sidebar.',
    tips: [
      'Tambahkan nama fitur, kategori, dan template prompt otomatis',
      'Fitur baru langsung muncul di sidebar dan bisa dipakai kapan saja'
    ],
    processorMode: 'text-to-image',
  },

  // 5. SUPER PRODUK STUDIO (5)
  {
    id: 'studio-busana',
    name: 'Studio Busana',
    categoryId: 'super-produk',
    featured: true,
    sampleImage: sampleFashion,
    description: 'Foto baju di manekin atau gantungan langsung dipakai model studio profesional dengan lipatan natural.',
    tips: [
      'Upload foto busana dengan bagian kerah & lengan terlihat rapi',
      'Pilih latar Studio Putih, Dinding Cream Monstera, atau Outdoor Cafe'
    ],
    bgPresets: ['Studio Putih', 'Dinding Cream + Monstera', 'Butik Mewah', 'Outdoor Jalanan'],
    processorMode: 'product-studio',
  },
  {
    id: 'studio-hijab',
    name: 'Studio Hijab',
    categoryId: 'super-produk',
    featured: true,
    sampleImage: sampleFashion,
    description: 'Tampilkan koleksi pashmina, voal, atau khimar pada model AI Muslimah dengan tekstur kain akurat.',
    tips: [
      'Pastikan motif dan warna asli hijab tertangkap di cahaya netral',
      'Cocok untuk katalog brand modest fashion & persiapan koleksi Lebaran'
    ],
    bgPresets: ['Studio Putih', 'Warm Terracotta Studio', 'Taman Cerah', 'Interior Kafe'],
    processorMode: 'warm-editorial',
  },
  {
    id: 'model-ai-fashion',
    name: 'Model AI Fashion',
    categoryId: 'super-produk',
    isNew: true,
    sampleImage: sampleFashion,
    description: 'Ganti wajah dan pose model katalog fashion untuk variasi konten sosial media tanpa sewa model baru.',
    tips: [
      'Upload foto produk fashion yang sudah terpakai atau flat lay',
      'Pilih rasio 3:4 atau 9:16 untuk tampilan maksimal'
    ],
    processorMode: 'portrait-studio',
  },
  {
    id: 'foto-atasan',
    name: 'Foto Atasan & Kemeja',
    categoryId: 'super-produk',
    sampleImage: samplePortrait,
    description: 'Khusus produk atasan (kaos, kemeja, jaket, blazer) dengan fokus kerapian bahu dan kerah.',
    tips: [
      'Foto atasan digantung datar agar proporsi sablon/motif tetap presisi',
      'Tambahkan deskripsi celana/bawahan pasangan di kolom keinginan'
    ],
    processorMode: 'product-studio',
  },
  {
    id: 'virtual-tryon-all',
    name: 'Foto Fashion All Produk',
    categoryId: 'super-produk',
    isNew: true,
    sampleImage: sampleFashion,
    description: 'Kombinasikan tas, sepatu, kacamata, dan jam tangan dalam satu frame katalog editorial.',
    tips: [
      'Unggah foto aksesori utama dari sudut jelas',
      'Pilih gaya Studio Premium untuk hasil menyerupai lookbook brand besar'
    ],
    processorMode: 'product-studio',
  },

  // 6. EDIT & MANIPULASI (10)
  {
    id: 'hapus-background',
    name: 'Hapus Background',
    categoryId: 'edit-manipulasi',
    featured: true,
    sampleImage: sampleProduct,
    description: 'Pisahkan subjek utama dari latar belakang secara instan dan unduh PNG bersih berlatar transparan.',
    tips: [
      'Cocok untuk logo, produk UMKM, dan potongan stiker',
      'Unduhan menghasilkan latar transparan siap tempel ke Canva/desain lain'
    ],
    bgPresets: ['Transparan PNG', 'Putih Bersih', 'Abu-abu Studio'],
    processorMode: 'remove-bg',
  },
  {
    id: 'ubah-background',
    name: 'Ubah Background',
    categoryId: 'edit-manipulasi',
    featured: true,
    sampleImage: samplePortrait,
    description: 'Ganti latar belakang foto lama menjadi kantor modern, studio estetik, atau pantai tropis.',
    tips: [
      'Pilih preset latar atau tuliskan suasana latar impianmu',
      'Pencahayaan subjek akan otomatis disesuaikan dengan latar baru'
    ],
    processorMode: 'change-bg',
  },
  {
    id: 'kuas-ajaib',
    name: 'Kuas Ajaib (Inpainting)',
    categoryId: 'edit-manipulasi',
    isNew: true,
    featured: true,
    hasBrushMask: true,
    sampleImage: samplePortrait,
    description: 'Coret area tertentu pada foto untuk mengganti baju, menambah aksesoris, atau memperbaiki detail.',
    tips: [
      'Sapukan kuas coral tepat di bagian foto yang ingin diubah',
      'Tuliskan penggantinya di kolom keinginan (misal: ganti jadi blazer krem)'
    ],
    processorMode: 'inpaint-mask',
  },
  {
    id: 'hapus-objek',
    name: 'Hapus Objek',
    categoryId: 'edit-manipulasi',
    hasBrushMask: true,
    sampleImage: sampleProduct,
    description: 'Hilangkan orang lewat, kabel listrik, noda, atau benda mengganggu di foto secara mulus.',
    tips: [
      'Coret objek yang ingin dihapus menggunakan kuas di atas pratinjau foto',
      'AI akan mengisi area tersebut mengikuti tekstur latar di sekitarnya'
    ],
    processorMode: 'inpaint-mask',
  },
  {
    id: 'perbaiki-foto',
    name: 'Perbaiki Foto (HD Upscale)',
    categoryId: 'edit-manipulasi',
    featured: true,
    sampleImage: samplePortrait,
    description: 'Pertajam foto buram/pecah dari WhatsApp menjadi jernih, cerah, dan beresolusi studio.',
    tips: [
      'Sangat cocok untuk foto kiriman kompresi chat yang pecah',
      'Mengembalikan detail ketajaman mata, rambut, dan tekstur kain'
    ],
    processorMode: 'enhance',
  },
  {
    id: 'outpainting-perluas',
    name: 'Perluas Foto (Outpainting)',
    categoryId: 'edit-manipulasi',
    sampleImage: sampleFashion,
    description: 'Perlebar bingkai foto yang terlalu sempit (misal potret ke lanskap 16:9) tanpa memotong subjek.',
    tips: [
      'Pilih Rasio Foto target (misalnya 16:9 atau 9:16)',
      'Bagian tepi akan diperluas secara alami mengikuti konteks foto'
    ],
    processorMode: 'outpaint',
  },
  {
    id: 'ubah-angle',
    name: 'Ubah Angle Kamera',
    categoryId: 'edit-manipulasi',
    sampleImage: sampleProduct,
    description: 'Putar sudut pandang foto produk atau bangunan ke tampilan samping, low-angle, atau bird-eye view.',
    tips: [
      'Pilih arah sudut kamera yang diinginkan di kolom gaya',
      'Berguna untuk membuat foto variasi produk dari 1 foto tunggal'
    ],
    styleModes: ['45° Kiri', '45° Kanan', 'Low Angle Hero', 'Top-Down Flat Lay'],
    processorMode: 'angle-shift',
  },
  {
    id: 'ubah-pose',
    name: 'Ubah Pose',
    categoryId: 'edit-manipulasi',
    isNew: true,
    sampleImage: sampleFashion,
    description: 'Sesuaikan gestur tubuh atau pose tangan model katalog tanpa mengurangi kemiripan wajah.',
    tips: [
      'Gunakan foto setengah badan atau seluruh badan yang jelas',
      'Pilih pose: Tangan di Saku, Bersidekap Profesional, atau Berjalan Santai'
    ],
    styleModes: ['Profesional Bersidekap', 'Santai Menoleh', 'Berjalan Editorial'],
    processorMode: 'portrait-studio',
  },
  {
    id: 'face-swap',
    name: 'Face Swap Pro',
    categoryId: 'edit-manipulasi',
    isNew: true,
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Wajah Target *',
    sampleImage: samplePortrait,
    description: 'Tukar wajah pada foto referensi atau template model katalog dengan pencocokan warna kulit otomatis.',
    tips: [
      'Upload foto badan/template di kotak pertama dan foto wajah jelas di kotak kedua',
      'Pastikan arah wajah kedua foto menghadap sudut yang mirip'
    ],
    processorMode: 'merge-photo',
  },
  {
    id: 'ubah-ekspresi',
    name: 'Ubah Ekspresi Wajah',
    categoryId: 'edit-manipulasi',
    isNew: true,
    sampleImage: samplePortrait,
    description: 'Ubah ekspresi wajah datar menjadi senyum hangat, tertawa natural, atau tatapan tegas percaya diri.',
    tips: [
      'Gunakan foto close-up wajah yang tajam',
      'Sangat membantu memperbaiki foto paspor atau momen grup saat ada yang berkedip'
    ],
    styleModes: ['Senyum Hangat', 'Senyum Gigi Natural', 'Serius Eksekutif'],
    processorMode: 'enhance',
  },
  {
    id: 'color-grading-sinematik',
    name: 'Color Grading Sinematik',
    categoryId: 'edit-manipulasi',
    sampleImage: sampleFashion,
    description: 'Terapkan tone warna film bioskop, Kodak Portra, atau tone hangat pastel ke foto harianmu.',
    tips: [
      'Cocok untuk foto traveling, prewedding, atau feed Instagram estetik',
      'Pilih preset Teal & Orange, Warm Cream, atau Monochrome Kontras'
    ],
    styleModes: ['Warm Cream Editorial', 'Teal & Orange Film', 'Kodak Portra'],
    processorMode: 'warm-editorial',
  },
  {
    id: 'foto-visa-paspor',
    name: 'Foto Visa & Paspor Global',
    categoryId: 'foto-studio',
    sampleImage: samplePortrait,
    description: 'Format otomatis foto visa Schengen, Jepang, AS, dan paspor RI sesuai standar latar putih/abu.',
    tips: [
      'Pastikan kedua telinga dan dahi terlihat jelas tanpa kacamata',
      'Pilih negara tujuan untuk penyesuaian proporsi wajah otomatis'
    ],
    bgPresets: ['Studio Putih', 'Abu-abu Muda Resmi'],
    styleModes: ['Standar Paspor RI', 'Visa Schengen 35x45', 'Visa US 2x2 inch'],
    processorMode: 'pas-foto',
  },
  {
    id: 'foto-anak-studio',
    name: 'Foto Anak Tematik',
    categoryId: 'foto-studio',
    sampleImage: samplePortrait,
    description: 'Buat potret ulang tahun anak bertema luar angkasa, negeri dongeng, atau piknik taman.',
    tips: [
      'Upload foto anak yang sedang tersenyum ke kamera',
      'Tambahkan tema favorit anak di kolom keinginan'
    ],
    processorMode: 'warm-editorial',
  },
  {
    id: 'stiker-wa-ai',
    name: 'Stiker WhatsApp & Telegram AI',
    categoryId: 'kenangan-kreatif',
    isNew: true,
    hasTitleInputs: true,
    sampleImage: samplePortrait,
    description: 'Ubah foto selfie menjadi paket stiker kartun 3D lengkap dengan outline putih dan teks ekspresif.',
    tips: [
      'Isi teks pendek di Judul Besar (misal: "OTW BOS!", "MAKASIH!")',
      'Otomatis berlatar transparan siap ekspor ke pembuat stiker WA'
    ],
    processorMode: 'art-stylize',
  },
  {
    id: 'kartu-ucapan-ai',
    name: 'Kartu Ucapan Hari Raya',
    categoryId: 'kenangan-kreatif',
    hasTitleInputs: true,
    sampleImage: sampleFashion,
    description: 'Buat kartu ucapan Idul Fitri, Natal, Imlek, atau Ulang Tahun dengan potret keluarga menyatu.',
    tips: [
      'Isi ucapan singkat pada Judul Besar dan nama keluarga di Teks Kecil',
      'Pilih nuansa ornamen ketupat emas, winter cozy, atau floral'
    ],
    processorMode: 'banner',
  },
  {
    id: 'desain-kemasan-skincare',
    name: 'Foto Studio Skincare & Kosmetik',
    categoryId: 'produk-marketing',
    isNew: true,
    sampleImage: sampleProduct,
    description: 'Percantik foto botol serum, cream, dan parfum dengan percikan air segar & pencahayaan luxury.',
    tips: [
      'Upload foto produk kemasan tegak dengan label menghadap depan',
      'Pilih latar Batu Alam, Percikan Air, atau Satin Minimalis'
    ],
    bgPresets: ['Percikan Air Segar', 'Batu Travertine', 'Satin Champagne', 'Studio Putih'],
    processorMode: 'product-studio',
  },
  {
    id: 'mockup-spanduk-billboard',
    name: 'Mockup Spanduk & Billboard',
    categoryId: 'produk-marketing',
    hasTitleInputs: true,
    sampleImage: sampleProduct,
    description: 'Pratinjau desain promosi brand Anda terpasang nyata di papan billboard kota dan neon box kafe.',
    tips: [
      'Upload poster atau foto produk utama untuk ditampilkan di billboard',
      'Ideal untuk presentasi klien agensi maupun promosi pembukaan toko'
    ],
    processorMode: 'mockup',
  },
  {
    id: 'foto-preorder-kuliner',
    name: 'Poster Pre-Order Kuliner',
    categoryId: 'super-produk',
    hasTitleInputs: true,
    sampleImage: sampleProduct,
    description: 'Buat poster PO harian katering, kue kering, atau kopi literan lengkap dengan harga & CTA.',
    tips: [
      'Isi nama menu di Judul Besar dan harga/jadwal PO di Teks Kecil',
      'Cocok dibagikan langsung ke WhatsApp Story dan grup komplek'
    ],
    processorMode: 'banner',
  },

  // 7. VIDEO AI & MOTION (4) - Latest 2026 Capabilities
  {
    id: 'video-produk-tiktok',
    name: 'Video Produk TikTok / Reels',
    categoryId: 'video-motion',
    isNew: true,
    featured: true,
    isVideoTool: true,
    sampleImage: sampleProduct,
    description: 'Hidupkan foto produk statis menjadi video animasi kamera sinematik 9:16 lengkap dengan teks promo.',
    tips: [
      'Upload foto produk bersih dan isi Judul Promo singkat (opsional)',
      'Hasil dapat diputar langsung dan diunduh sebagai klip video WebM'
    ],
    hasTitleInputs: true,
    styleModes: ['Zoom Sinematik', 'Orbit Halus', 'Slide Promo Cepat'],
    processorMode: 'video-motion',
  },
  {
    id: 'foto-jadi-video',
    name: 'Foto Jadi Video (Live Motion)',
    categoryId: 'video-motion',
    isNew: true,
    featured: true,
    isVideoTool: true,
    sampleImage: sampleFashion,
    description: 'Berikan efek gerak hidup (parallax depth, cahaya berkilau, zoom studio) pada potret kenangan.',
    tips: [
      'Cocok untuk menghidupkan foto wisuda, prewedding, atau foto keluarga',
      'Klik tombol Unduh untuk menyimpan versi video animasi'
    ],
    styleModes: ['Parallax Depth', 'Ken Burns Hangat', 'Showcase 360'],
    processorMode: 'video-motion',
  },
  {
    id: 'ai-avatar-presenter',
    name: 'AI Avatar Presenter',
    categoryId: 'video-motion',
    isNew: true,
    isVideoTool: true,
    hasTitleInputs: true,
    sampleImage: samplePortrait,
    description: 'Ubah foto potret menjadi presenter berita atau kreator konten dengan teks skrip & subtitle siap pakai.',
    tips: [
      'Gunakan foto menghadap kamera dengan bahu terlihat',
      'Isi Judul Segmen & kalimat pembuka di kolom teks'
    ],
    processorMode: 'video-motion',
  },
  {
    id: 'transisi-before-after',
    name: 'Video Transisi Before-After',
    categoryId: 'video-motion',
    isNew: true,
    isVideoTool: true,
    hasSecondUpload: true,
    upload2Label: 'Unggah Foto Sesudah (Opsional)',
    sampleImage: '/samples/sketch.jpg',
    description: 'Buat video geser Before-After otomatis untuk pamer hasil make-over ruangan, sketsa, atau edit foto.',
    tips: [
      'Upload foto awal dan foto hasil (atau biarkan sistem membuat versi studio otomatis)',
      'Sempurna untuk konten portofolio di Instagram Reels & TikTok'
    ],
    processorMode: 'video-motion',
  },
];

export const INITIAL_FEATURES = rawFeatures.map((f) => ({
  requiresUpload: f.requiresUpload !== undefined ? f.requiresUpload : true,
  uploadLabel: f.uploadLabel || 'Unggah Foto *',
  bgPresets: f.bgPresets || DEFAULT_BG_PRESETS,
  styleModes: f.styleModes || DEFAULT_STYLES,
  ...f,
}));
