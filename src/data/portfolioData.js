// Crisp editorial SVG portrait placeholder (replace with '/portrait.jpg' anytime)
const createPortraitSvg = (monochrome = false) => {
  const bg = monochrome ? '#E4DFD8' : '#1E293B';
  const accent1 = monochrome ? '#2A2826' : '#C8A45D';
  const accent2 = monochrome ? '#57534E' : '#38BDF8';
  const skin = monochrome ? '#D6D1C9' : '#E8C5A5';
  const suit = monochrome ? '#1C1B1A' : '#141923';

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 500" width="420" height="500">
    <defs>
      <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}" />
        <stop offset="100%" stop-color="${monochrome ? '#CFC8BE' : '#0F172A'}" />
      </linearGradient>
    </defs>
    <rect width="420" height="500" rx="210" fill="url(#pbg)" opacity="0.22" />
    <circle cx="210" cy="210" r="158" fill="none" stroke="${accent1}" stroke-width="1.2" stroke-dasharray="5 6" opacity="0.5" />
    <!-- Shoulders & Suit -->
    <path d="M72 475 C78 365, 138 332, 210 332 C282 332, 342 365, 348 475 Z" fill="${suit}" />
    <path d="M168 334 L210 412 L252 334 Z" fill="${monochrome ? '#ECE8E1' : '#F8FAFC'}" opacity="0.92" />
    <path d="M198 352 L210 418 L222 352 Z" fill="${accent1}" />
    <!-- Neck -->
    <rect x="184" y="274" width="52" height="68" rx="22" fill="${skin}" />
    <!-- Head -->
    <ellipse cx="210" cy="218" rx="68" ry="84" fill="${skin}" />
    <!-- Hair -->
    <path d="M140 205 C136 140, 174 114, 214 114 C258 114, 284 146, 279 205 C268 168, 240 154, 206 156 C174 158, 152 174, 140 205 Z" fill="${suit}" />
    <!-- Glasses -->
    <rect x="164" y="204" width="38" height="26" rx="7" fill="none" stroke="${suit}" stroke-width="3.2" />
    <rect x="218" y="204" width="38" height="26" rx="7" fill="none" stroke="${suit}" stroke-width="3.2" />
    <line x1="202" y1="216" x2="218" y2="216" stroke="${suit}" stroke-width="3" />
    <!-- Eyes & Smile -->
    <circle cx="183" cy="217" r="3.5" fill="${suit}" />
    <circle cx="237" cy="217" r="3.5" fill="${suit}" />
    <path d="M192 256 Q210 268 228 256" fill="none" stroke="${suit}" stroke-width="3" stroke-linecap="round" />
    <!-- Subtle Accent Badge -->
    <circle cx="315" cy="128" r="8" fill="${accent2}" opacity="0.7" />
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const createProjectPreview = ({ title, category, accent, bg }) => {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}" />
        <stop offset="100%" stop-color="#111111" />
      </linearGradient>
    </defs>
    <rect width="900" height="560" fill="url(#g)" />
    <g opacity="0.1" stroke="#FFFFFF">
      <path d="M0 140 H900 M0 280 H900 M0 420 H900" />
      <path d="M225 0 V560 M450 0 V560 M675 0 V560" />
    </g>
    <circle cx="670" cy="220" r="145" fill="${accent}" opacity="0.18" />
    <rect x="64" y="64" width="772" height="432" rx="22" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" />
    <text x="104" y="138" fill="${accent}" font-family="monospace" font-size="18" letter-spacing="3">${category.toUpperCase()}</text>
    <text x="104" y="230" fill="#F4EFEA" font-family="Georgia, serif" font-weight="700" font-size="48">${title}</text>
    <rect x="104" y="280" width="180" height="6" rx="3" fill="${accent}" />
    <text x="104" y="430" fill="rgba(244,239,234,0.6)" font-family="monospace" font-size="16">INTERACTIVE CASE STUDY // FAUZAN STUDIO</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const createCertificatePreview = ({ title, issuer, year, credentialId, accent }) => {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="#141312" />
    <rect x="40" y="40" width="1120" height="720" rx="20" fill="none" stroke="#C8A45D" stroke-width="2" opacity="0.85" />
    <rect x="60" y="60" width="1080" height="680" rx="14" fill="none" stroke="rgba(242,239,233,0.15)" stroke-width="1" />
    <circle cx="1010" cy="190" r="130" fill="${accent}" opacity="0.12" />
    <text x="110" y="145" fill="#C8A45D" font-family="monospace" font-size="18" letter-spacing="4">VERIFIED CREDENTIAL // ${year}</text>
    <text x="110" y="250" fill="#A8A29E" font-family="sans-serif" font-size="22">THIS CERTIFIES THAT</text>
    <text x="110" y="325" fill="#F4EFEA" font-family="Georgia, serif" font-weight="700" font-size="56">Fauzan Pratama</text>
    <text x="110" y="390" fill="#A8A29E" font-family="sans-serif" font-size="22">HAS SUCCESSFULLY COMPLETED</text>
    <text x="110" y="465" fill="#FFFFFF" font-family="sans-serif" font-weight="700" font-size="38">${title}</text>
    <line x1="110" y1="535" x2="1090" y2="535" stroke="rgba(242,239,233,0.16)" stroke-width="1.5" />
    <text x="110" y="605" fill="#78716C" font-family="monospace" font-size="16">ISSUED BY</text>
    <text x="110" y="644" fill="#F4EFEA" font-family="sans-serif" font-weight="600" font-size="26">${issuer}</text>
    <text x="720" y="605" fill="#78716C" font-family="monospace" font-size="16">CREDENTIAL ID</text>
    <text x="720" y="644" fill="#C8A45D" font-family="monospace" font-size="22">${credentialId}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const portfolioData = {
  personalInfo: {
    name: 'FAUZAN',
    shortName: 'FAUZAN',
    initials: 'FZ',
    statusLabel: 'Independent Freelancer',
    availability: 'AVAILABLE FOR NEW WORK',
    location: 'Bukittinggi, Indonesia',
    timezone: 'Asia/Jakarta',
    remoteBadge: 'INFORMATICS GRADUATE ● ITERA',
    bio: 'Saya adalah lulusan baru Sarjana Teknik Informatika ITERA yang senang mengeksplorasi dunia pemrograman web dan terus mengasah kemampuan di setiap prosesnya. Ruang digital ini menjadi cerminan jati diri. Saya seseorang yang gemar belajar hal baru, memecahkan masalah, dan bertumbuh bersama teknologi.',
    // portraitMono: createPortraitSvg(true),
    // portraitColor: createPortraitSvg(false),
    portraitMono: '/fauzan.png',
    portraitColor: '/fauzan.png',
  },

  roles: [
    'Web Developer',
    'Frontend Web Developer',
    'Informatics Graduate',
    'UI/UX Enthusiast',
    'Fullstack Web Learner',
  ],

  abilityStats: [
    { name: 'PHP Web Development', score: 90 },
    { name: 'Web Information Systems', score: 85 },
    { name: 'HTML, CSS & JavaScript', score: 88 },
    { name: 'MySQL & Database Design', score: 85 },
    { name: 'React & Interactive Web', score: 78 },
  ],

  doorCategories: [
    {
      id: 'door-projects',
      title: 'Web Projects',
      subtitle: 'Web Applications',
      filterKey: 'All',
      targetSection: 'projects',
      color: '#1E3148', // Navy Blue
      plateNumber: '01',
    },
    {
      id: 'door-certificates',
      title: 'Certificates',
      subtitle: 'Verified Courses & Honors',
      filterKey: 'Certificates',
      targetSection: 'certificates',
      color: '#9B5228', // Terracotta
      plateNumber: '02',
    },
  ],

  projects: [
    {
      id: 'ekinerja-pegawai',
      title: 'Sistem Laporan Kinerja Harian Pegawai Berbasis Website',
      category: 'Web Development',
      year: '2024',
      shortDescription:
        'Aplikasi web interaktif yang menggantikan pencatatan buku manual untuk memudahkan pelaporan kinerja harian pegawai serta ekspor data langsung ke Excel.',
      fullDescription:
        'Dikembangkan pada program Kerja Praktik di Divisi Perencanaan Data dan Informasi KPU Kota Bukittinggi. Sistem ini mentransformasi proses pencatatan aktivitas kerja pegawai yang semula dilakukan secara manual di buku dan form statis menjadi aplikasi web dengan interaksi visual yang lebih intuitif, sekaligus mempermudah admin merekap dan mengunduh laporan kinerja langsung dalam format Excel.',
      challenge:
        'Pencatatan kinerja harian di buku manual sering menyulitkan pencarian riwayat kerja, sementara penggunaan form sebelumnya kurang interaktif dan memaksa admin menyalin ulang data secara manual ke dalam Excel.',
      solution:
        'Merancang antarmuka web yang lebih visual dan ramah pengguna untuk mempercepat penginputan harian pegawai, serta membangun fitur rekapitulasi otomatis yang memungkinkan admin menginput dan mengekspor data kinerja langsung ke Excel.',
      tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SDLC Waterfall'],
      images: [
        '/public/projects/ekinerja/ekinerja-homepage.png',
        '/public/projects/ekinerja/login.png',
        '/public/projects/ekinerja/ekinerja.png'
      ],
      liveUrl: 'https://www.ekinerja-sekretariatkpubkt.com',
      repoUrl: 'https://github.com/FAUZAN-RSTFR/SLKP-KPUBukittinggi-main.git',
    },
    {
      id: 'coursemate',
      title: 'CourseMate - Course Recommendation App',
      category: 'Fullstack App',
      year: '2024',
      shortDescription:
        'Aplikasi mobile rekomendasi kursus online berbasis Machine Learning yang dikembangkan sebagai Capstone Project Bangkit Academy (Top 5 Best Capstone Teams).',
      fullDescription:
        'CourseMate adalah aplikasi Android yang dirancang untuk membantu pengguna menemukan dan mengikuti kursus online secara efektif berdasarkan minat dan gaya belajar. Aplikasi ini memanfaatkan teknologi Machine Learning untuk memberikan rekomendasi pembelajaran yang dipersonalisasi, dilengkapi fitur tes preferensi dan chatbot interaktif. Proyek ini berhasil meraih predikat Top 5 Capstone Teams pada program Bangkit Academy 2024.',
      challenge:
        'Menyediakan arsitektur backend dan layanan cloud yang andal untuk mendukung integrasi model Machine Learning, autentikasi pengguna, serta penyimpanan data kursus pada aplikasi mobile lintas disiplin.',
      solution:
        'Merancang arsitektur Cloud Computing dan alur data backend, lalu mendeploy infrastruktur serta layanan aplikasi menggunakan Google CLoud Platform (GCP) dan Firebase agar terintegrasi lancar dengan aplikasi Android.',
      tools: ['Google Cloud Platform (GCP)', 'Firebase', 'Backend', 'Cloud Computing'],
      image: ['/public/coursemate.png'],
      liveUrl: 'https://example.com/kinetix-ds',
      repoUrl: 'https://github.com/CourseMate-Capstone-Project',
    },
    {
      id: 'sistem-arsip',
      title: 'Sistem Informasi Arsip surat Berbasis Website',
      category: 'Fullstack App',
      year: '2025',
      shortDescription:
        'Aplikasi berbasis web untuk mendigitalisasi pengelolaan dokumen, mulai dari pencatatan, pelacakan disposisi, pencarian arsip, hingga cetak laporan rekapitulasi bulanan.',
      fullDescription:
        'Sistem Informasi Arsip Surat ini dikembangkan sebagaiproyek Tugas Akhir untuk KPU Kota Bukittinggi guna menggantikan proses pencatatan manual. Sistem dirancang dengan alur kerja terstruktur untuk mempermudah staf dalam mengelola surat masuk/keluar, melacak status disposisi, mencari dokumen secara cepat, serta mencetak laporan rekapitulasi bulanan.',
      challenge:
        'sehingga menyulitkan pencarian dokumen, memperlambat pelacakan disposisi, dan rawan terjadi redudansi atau kehilangan data saat penyusunan laporan.',
      solution:
        'Menganalisis kebutuhan pengguna dan merancang struktur basis data dengan pendekatan Modified Waterfall. Membangun aplikasi web terintegrasi menggunakan PHP dan MySQL yang dilengkapi fitur manajemen arsip, pelacakan disposisi, serta rekapitulasi laporan otomatis yang telah melalui tahap pengujian fungsional.',
      tools: ['PHP', 'Laravel', 'MySQL', 'Modified Waterfall'],
      images: [
        '/public/projects/arsip/arsip-homepage.png',
        '/public/projects/arsip/arsip-l-login.png',
        '/public/projects/arsip/arsip-light-dashboard.png',
        '/public/projects/arsip/arsip-dark-dashboard.png'
      ] ,
      liveUrl: 'https://www.arsipsurat.ekinerja-sekretariatkpubkt.com',
      repoUrl: 'https://github.com/FAUZAN-RSTFR/Arsip-KPU-BKT.git',
    },
  ],

  certificates: [
    {
      id: 'cloud-computing-bangkit',
      title: 'Bangkit Academy - Cloud Computing',
      issuer: 'Bangkit Academy (Google, GoTo, Traveloka)',
      year: '2025',
      credentialId: 'BA24/GRAD/XXIV-01/C119B4KY1448',
      description:
        'Menyelesaikan program Bangkit Academy specializing in Cloud Computing periode 6 September 2024 - 31 Desember 2024, sebuah akademi teknologi yang dipimpin oleh Google bersama GoTo dan Traveloka.',
      skills: ['Cloud Computing', 'Google Cloud Platform (GCP)', 'Firebase', 'Backend'],
      image: '/public/projects/certificates/cc-bangkit.png',
    },
    {
      id: 'juara-1-itgt-2022',
      title: 'Juara 1 - ITERS Got Talent 2022',
      issuer: 'Swarnafest ITERA',
      year: '2023',
      credentialId: 'B/01.012/SRT/ITGT.KRA.KM ITERA/ITERA/II/2023',
      description:
        'Meraih Juara 1 bersama IKM ITERA dalam ajang pencarian bakat ITERA Got Talent 2022 yang diselenggarakan oleh Swarnafest ITERA pada 28 September - 3 Desember 2022',
      skills: ['Performing Arts', 'Teamwork', 'Creativity', 'Stage Performance'],
      image: '/public/projects/certificates/itgt.jpeg',
    },
    {
      id: 'magang-kpu-bukittinggi-2024',
      title: 'Sertifikat Magang Kerja - KPU Kota Bukittinggi',
      issuer: 'Komisi Pemilihan Umum Kota Bukittinggi',
      year: '2024',
      credentialId: '788/HM.03.4-SD/1375/2024',
      description:
        'Menyelesaikan program Magang Kerja di Koimisi Pemilihan Umum (KPU) Kota Bukittinggi pada periode 24 Juli - 30 Agustus 2024 sebagai mahasiswa Institut Teknologi Sumatera.',
      skills: ['Kerja Praktik', 'Administrasi', 'Sistem Informasi', 'Pengembangan Web'],
      image: '/public/projects/certificates/magang-kpu.jpeg',
    },
    {
      id: 'msib-batch-7-dicoding',
      title: 'Sertifikat Kepesertaan - MSIB Batch 7 (Dicoding Indonesia)',
      issuer: 'Pelaksana Pusat Kampus Merdeka - Yayasan Dicoding Indonesia',
      year: '2024',
      credentialId: 'ID Kegiatan: 9575559',
      description: 'Sertifikat kepesertaan atas penyelesaian program Studi Independen Bersertifikat (MSIB) Angkatan 7 di Yayasan Dicoding Indonesia',
      skills: ['Cloud Computing', 'Pengembangan Aplikasi'],
      image: '/public/projects/certificates/msib.png',
    },
    {
      id: 'hmif-itera-nawasena-2024',
      title: 'Sertifikat Organisasi - HMIF Itera (Kabinet Nawasena)',
      issuer: 'Himpunan Mahasiswa Informatika ITERA',
      year: '2024',
      credentialId: '174/417/SRT/HMIF/I/2024',
      description: 'Sertifikat penghargaan atas pengabdian sebagai Badan Pengurus HMIF ITERA Kabinet Nawasena periode 2023/2024 dengan jabatan Staff Divisi Kewirausahaan.',
      skills: ['Kewirausahaan', 'Organisasi', 'Kolaborasi Tim', 'Manajemen Program'],
      image: '/public/projects/certificates/sertif-hmif.png',
    },
    {
      id: 'ikm-itera-palito-sangsako-2024',
      title: 'Sertifikat Organisasi - IKM-ITERA (Kabinet Palito Sangsako)',
      issuer: 'Ikatan Keluarga Minagkabau Institut Teknologi Sumatera',
      year: '2024',
      credentialId: 'B/07.316/IKM-ITERA/II/2024',
      description: 'Sertifikat penghargaan atas pengabdian sebagai Badan Pengurus Harian IKM-ITERA Kabinet Palito Sangsako periode 2023/2024 dengan jabatan Staff Divisi Musik & Vokal.',
      skills: ['Musik', 'Organisasi', 'Kolaborasi Tim', 'Seni Budaya'],
      image: '/public/projects/certificates/Sertifikat BPH Palito Sangsako 2324.png',
    },
    {
      id: 'top-5-capstone-bangkit',
      title: 'Certificate of Achievement - Top 5 Capstone Teams (Bangkit)',
      issuer: 'Bangkit Academy (Google, GoTo, Traveloka)',
      year: '2025',
      credentialId: 'BA24/BEST/XXV-01/C119B4KY1448',
      description: 'Masuk jajaran Top 5 Capstone Teams di Bangkit Capstone Project',
      skills: ['Capstone Project', 'Cloud Computing', 'Team Collaboration', 'Problem Solving'],
      image: '/public/projects/certificates/top-5-bangkit.png'
    },
    {
      id: 'top-50-product-track-bangkit',
      title: 'Certificate of Achievement - Top 50 Product Track Teams (Bangkit)',
      issuer: 'Bangkit Academy (Google, GoTo, Traveloka)',
      year: '2025',
      credentialId: 'BA24/PROD/XXV-01/C119B4KY1448',
      description: 'Terpilih sebagai Top 50 Product Track Teams pada Bangkit Capstone Project mengasah validasi ide, iterasi produk, dan eksekusi teknis bersama tim lintas disiplin untuk menjawab tantangan nyata.',
      skills: ['Product Track', 'Capstone Project', 'Cloud Computing', 'Team Collaboration'],
      image: '/public/projects/certificates/top-50-bangkit.png'
    }
  ],

  timeline: [
    {
      year: '2026',
      type: 'Thesis / Project',
      period: 'Jul 2025 - Jan 2026',
      title: 'Web-Based Letter Archive Information System',
      organization: 'KPU Kota Bukittinggi • Institut Teknologi Sumatera',
      points: [
        'Menganalisis kebutuhan pengguna dan merancang alur proses bisnis serta struktur pengelolaan data arsip surat dengan pendekatan Modified Waterfall.',
        'Mengembangkan sistem informasi arsip surat berbasis website menggunakan Laravel dan MySQL untuk mendigitalisasi pencatatan manual.',
        'Melaksanakan pengujian fungsional untuk memvalidasi keandalan sistem dan menyusun dokumentasi teknis secara terstruktur.'
      ],
    },
    {
      year: '2024',
      type: 'Program',
      period: 'Sep 2024 - Des 2024',
      title: 'Cloud Computing Cohort (MSIB Batch 7)',
      organization: 'Bangkit Academy (Google, GoTo, Traveloka) • Remote',
      points: [
        'Mempelajari perancangan insfrastruktur cloud, pengembangan backend, dan manajemen database menggunakan layanan Google Cloud Platform (GCP).',
        'Berkolaborasi dalam tim lintas divisi untuk merancang alur data, prototype backend, dan mengintegrasikan layanan aplikasi pada Capstone Project.'
      ]
    },
    {
      year: '2024',
      type: 'Intership',
      period: 'Jul 2024 - Agt 2024',
      title: 'Data & Information Planning Staff',
      organization: 'KPU Kota Bukittinggi • On-site',
      points: [
        'Menganalisis kebutuhan sistem bersama tim dan menggembangkan modul antarmuka pada Sistem Laporan Kinerja Harian Pegawai Berbasis Website menggunakan metode Waterfall.',
        'Mengelola penginputan, pembaruan, pengolahan, serta validasi data kuantitatif operasional lembaga ke dalam sistem internal dan Microsoft Excel.',
        'Melakukan pengujian funsgsional aplikasi dan menyusun laporan teknis hasil pengembangan'
      ]
    },
    {
      year: '2024',
      type: 'Organization',
      peiode: 'Feb 2023 - Feb 2024',
      title : 'Entrepreneurship Division Staff',
      organization: 'Himpunan Mahasiswa Infomatika (HMIF) ITERA',
      points: [
        'Mendukung Kepala Divisi dalam merencanakan dan mengeksekusi program kerja divisi kewirausahaan sesuai target.',
        'Berperan aktif sebagai panitia seminar kewirausahaan mulai dari tahap persiapan hingga pelaksanaan acara.'
      ]
    },
    {
      year: '2024',
      type: 'Organization',
      period: 'Mar 2022 - Mar 2024',
      title: "Staff Divisi Musik",
      organization: 'Ikatan Keluarga Minangkabau (IKM-ITERA)',
      points: [
        'Bertanggung jawab atas pengadaan, inventarisasi, dan pemeliharaan fasilitas alat musik untuk menunjang operasional kesenian organisasi',
        'Mewakili IKM-ITERA dalam berbagai pertunjukan dan acara kesenian musik di dalam maupun luar kampus.'
      ]
    },
    {
      year: '2021',
      type: 'Education',
      periode: 'Agt 2021 - Jan 2026',
      title: 'S1 Teknik Informatika (IPK 3.52 / 4.00)',
      organization: 'Institut Teknologi Sumatera (ITERA) • Lampung Selatan',
      points: [
        'Fokus pada pengembangan sistem informasi berbasis web, analisis kebutuhan sistem, dan pemodelan alur proses bisnis.',
        'Skripsi Tugas Akhir: Rancang Bangun Sistem Informasi Arsip Surat Berbasis Website Dengan Metode Modified Waterfall (Studi Kasus: KPU Kota Bukittinggi).',
      ],
    },
    {
      year: '2018',
      type: 'Education',
      period: 'Sep 2018 — Apr 2021',
      title: 'Jurusan IPA (Nilai Akhir: 85)',
      organization: 'MAN 1 Bukittinggi • Sumatera Barat',
      points: [
        'Menyelesaikan pendidikan menengah atas jurusan IPA di MAN 1 Bukittinggi.',
      ],
    },
  ],

  contactInfo: {
    email: 'fauzan.office29@gmail.com',
    socials: [
      { name: 'LinkedIn', handle: 'in/fauzan', url: 'www.linkedin.com/in/fauzan-f29' },
      { name: 'GitHub', handle: '@fauzan-dev', url: 'https://github.com/FAUZAN-RSTFR' },
      { name: 'Instagram', handle: '@fauzan____29', url: 'https://www.instagram.com/fauzan____29/' },
      { name: 'WhatsApp', handle: '+62 823-8485-6151', url: 'https://wa.me/6282384856151' },
    ],
  },

  initialComments: [
    {  
      id: 'cmt-1',
      name: 'Raka Mahendra',
      role: 'Product Designer @ Studio Karsa',
      message:
        'Saklar tali di pojok kanan atas dan kartu ability 3D-nya kreatif banget! Nuansa kertas hangatnya terasa sangat editorial.',
      createdAt: '2 hari yang lalu',
    },
    {
      id: 'cmt-2',
      name: 'Nadia Putri',
      role: 'Frontend Engineer',
      message:
        'Animasi 4 pintu melengkung dan flipping notepad di hero bikin betah eksplorasi tiap bagiannya. Keren banget!',
      createdAt: '5 hari yang lalu',
    },
    {
      id: 'cmt-3',
      name: 'Dimas Wijaya',
      role: 'Tech Lead',
      message:
        'Transisi Light ke Dark mode mulus dan rapi. Sukses terus proyek-proyek kreatif berikutnya, Zan!',
      createdAt: '1 minggu yang lalu',
    },
  ],
};
