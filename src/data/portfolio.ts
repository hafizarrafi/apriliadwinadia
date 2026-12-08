export type Lang = 'id' | 'en';
export type ExperienceCategory = 'hse-qa' | 'clinical' | 'community';

export interface ExperienceStory {
    id: string;
    tag: string;
    title: string;
    summary: string;
    paragraphs: string[];
    takeaway?: string;
    photos: GalleryItem[];
}

export interface ExperienceItem {
    id: string;
    category: ExperienceCategory;
    badge: string;
    role: string;
    org: string;
    period: string;
    location: string;
    summary: string;
    context: string;
    responsibilities: string[];
    complianceFocus: string;
    skills: string[];
    photos?: GalleryItem[];
    stories?: ExperienceStory[];
}

export interface CompetencyItem {
    id: 'hse' | 'qa' | 'eh' | 'gis';
    tag: string;
    title: string;
    desc: string;
    items: string[];
}

export interface GalleryItem {
    src: string;
    title: string;
    caption: string;
}

export interface CredentialItem {
    id: string;
    badge: string;
    title: string;
    issuer: string;
    date: string;
    detail: string;
    imageSrc?: string;
    pdfUrl?: string;
    actionLabel: string;
}

export interface PortfolioLocale {
    pageTitle: string;
    topbar: {
        breadcrumb: string;
        print: string;
        lightMode: string;
        darkMode: string;
    };
    sidebar: {
        searchPlaceholder: string;
        groups: {
            title: string;
            items: { id: string; label: string }[];
        }[];
    };
    hero: {
        eyebrow: string;
        statusBadge: string;
        headline: string;
        subheadline: string;
        ctaPrimary: string;
        ctaSecondary: string;
        photoModeGrad: string;
        photoModeFormal: string;
        floatBadge1: string;
        floatBadge2: string;
    };
    kpis: { value: string; label: string; sub: string }[];
    competenciesSection: {
        eyebrow: string;
        title: string;
        desc: string;
    };
    competencies: CompetencyItem[];
    experienceSection: {
        eyebrow: string;
        title: string;
        desc: string;
        filters: Record<'all' | ExperienceCategory, string>;
        viewDetail: string;
        modalLabels: {
            context: string;
            responsibilities: string;
            compliance: string;
            skills: string;
            documentation: string;
        };
    };
    experiences: ExperienceItem[];
    researchSection: {
        eyebrow: string;
        title: string;
        subtitle: string;
        steps: { num: string; title: string; desc: string }[];
        tools: string[];
    };
    educationSection: {
        eyebrow: string;
        title: string;
        degree: string;
        school: string;
        period: string;
        gpa: string;
        coursesTitle: string;
        courses: string[];
        langTitle: string;
        languages: { name: string; level: string }[];
        softSkills: string[];
        galleryTitle: string;
        gallerySubtitle: string;
        gallery: GalleryItem[];
        credentialsTitle: string;
        credentials: CredentialItem[];
    };
    leadershipSection: {
        eyebrow: string;
        title: string;
        items: { year: string; title: string; org: string; desc: string; highlight?: boolean }[];
    };
    contactSection: {
        eyebrow: string;
        title: string;
        desc: string;
        emailLabel: string;
        copyBtn: string;
        copied: string;
        waLabel: string;
        waBtn: string;
        liLabel: string;
        liBtn: string;
        locLabel: string;
        footerNote: string;
    };
}

export const PORTFOLIO_META = {
    name: 'Aprilia Dwi Nadiana',
    degree: 'S.Tr.Kes',
    fullName: 'Aprilia Dwi Nadiana, S.Tr.Kes',
    location: 'Surabaya, Jawa Timur, Indonesia',
    email: 'nadia.aprilia2004@gmail.com',
    phoneDisplay: '+62 821-4449-3056',
    phoneWa: '6282144493056',
    linkedin: 'https://www.linkedin.com/in/aprilia-dwi-nadiana/',
    photos: {
        formal: '/images/profile-aprilia.jpg',
        gradPortrait: '/images/grad-portrait.jpg',
        gradBanner: '/images/grad-banner.jpg',
        gradToga: '/images/grad-toga.jpg',
        gradCandid: '/images/grad-candid.jpg',
    },
};

export const PORTFOLIO_CONTENT: Record<Lang, PortfolioLocale> = {
    id: {
        pageTitle: 'Aprilia Dwi Nadiana, S.Tr.Kes — Portofolio K3 (HSE) & Quality Assurance',
        topbar: {
            breadcrumb: 'Portofolio Aprilia',
            print: 'PDF',
            lightMode: 'Mode Terang',
            darkMode: 'Mode Gelap',
        },
        sidebar: {
            searchPlaceholder: 'Cari topik...',
            groups: [
                {
                    title: 'Ringkasan',
                    items: [
                        { id: 'overview', label: 'Profil' },
                        { id: 'competencies', label: 'Keahlian' },
                    ],
                },
                {
                    title: 'Pengalaman',
                    items: [
                        { id: 'experience', label: 'Pengalaman' },
                    ],
                },
                {
                    title: 'Riset & Akademik',
                    items: [
                        { id: 'research', label: 'Riset' },
                        { id: 'education', label: 'Pendidikan' },
                    ],
                },
                {
                    title: 'Kepemimpinan & Kontak',
                    items: [
                        { id: 'leadership', label: 'Organisasi' },
                        { id: 'contact', label: 'Kontak' },
                    ],
                },
            ],
        },
        hero: {
            eyebrow: 'KESEHATAN LINGKUNGAN · K3 (HSE) · QUALITY ASSURANCE',
            statusBadge: 'Terbuka untuk Peluang K3 (HSE) & Quality Assurance',
            headline: 'Quality Assurance & Industrial HSE Specialist',
            subheadline:
                'Sarjana Terapan Kesehatan Lingkungan (Cum Laude, IPK 3,59) dengan pengalaman langsung di Quality Assurance industri fumigasi, implementasi SMK3 & audit internal manufaktur, serta manajemen risiko lingkungan.',
            ctaPrimary: 'Lihat Pengalaman HSE & QA',
            ctaSecondary: 'Hubungi Saya',
            photoModeGrad: 'Wisuda',
            photoModeFormal: 'Formal',
            floatBadge1: 'S.Tr.Kes · Cum Laude 3,59',
            floatBadge2: 'QA & SMK3 Compliance',
        },
        kpis: [
            { value: '3.59 / 4.00', label: 'IPK Cum Laude', sub: 'Poltekkes Kemenkes Surabaya' },
            { value: '5 Sektor', label: 'Pengalaman Lapangan', sub: 'QA, Manufaktur, Karantina, RS, Komunitas' },
            { value: 'SMK3 & QA', label: 'Kepatuhan & Audit', sub: 'SOP, HIRA, Limbah B3 & Karantina' },
            { value: 'QGIS · R · FTIR', label: 'Riset & Analitik', sub: 'Pemetaan Spasial & Karakterisasi' },
        ],
        competenciesSection: {
            eyebrow: 'PILAR KOMPETENSI',
            title: 'Keahlian Inti K3, QA & Kesehatan Lingkungan',
            desc: 'Kombinasi kepatuhan regulasi industri, pengawasan mutu operasional, sanitasi klinis, dan analisis data lingkungan berbasis GIS.',
        },
        competencies: [
            {
                id: 'hse',
                tag: 'Prioritas Industri',
                title: 'K3 (HSE) & SMK3 Industri',
                desc: 'Pengawasan keselamatan kerja, administrasi SMK3, identifikasi bahaya & penilaian risiko (HIRA), serta inspeksi limbah industri.',
                items: [
                    'Administrasi & Dokumentasi SMK3',
                    'Audit Internal K3',
                    'Identifikasi Bahaya & Penilaian Risiko',
                    'Inspeksi Keselamatan & Limbah Industri',
                ],
            },
            {
                id: 'qa',
                tag: 'Operasional & Mutu',
                title: 'Quality Assurance & Kepatuhan Regulasi',
                desc: 'Memastikan layanan fumigasi dan pengendalian hama berjalan sesuai SOP, standar Badan Karantina Indonesia, dan kepuasan pelanggan.',
                items: [
                    'QA Layanan Fumigasi & Pengendalian Hama',
                    'Standar Badan Karantina Indonesia',
                    'Verifikasi SOP & Pengendalian Dokumen',
                    'Evaluasi Mutu & Kepatuhan Lapangan',
                ],
            },
            {
                id: 'eh',
                tag: 'Sanitasi & Klinis',
                title: 'Kesehatan Lingkungan, Limbah B3 & RS',
                desc: 'Pengelolaan limbah B3 dan air limbah, pemantauan kualitas udara dalam ruangan, PPI rumah sakit, serta surveilans karantina.',
                items: [
                    'Pengelolaan Limbah B3 & Air Limbah',
                    'Sanitasi Rumah Sakit & Kualitas Udara',
                    'Pencegahan & Pengendalian Infeksi (PPI)',
                    'Surveilans Kesehatan Karantina',
                ],
            },
            {
                id: 'gis',
                tag: 'Riset & Analitik',
                title: 'Riset Lingkungan, GIS & Data Analitik',
                desc: 'Pemetaan spasial pencemaran lingkungan, karakterisasi polimer menggunakan FTIR, dan analisis statistik data penelitian.',
                items: [
                    'QGIS & ArcGIS Pro (Pemetaan Spasial)',
                    'RStudio & Analisis Data Statistik',
                    'Spektroskopi FTIR & Analisis Mikroplastik',
                    'Microsoft Office (Excel Lanjutan) & Pelaporan',
                ],
            },
        ],
        experienceSection: {
            eyebrow: 'REKAM JEJAK PROFESIONAL',
            title: 'Pengalaman Kerja & Magang Lintas Sektor',
            desc: 'Klik setiap kartu untuk melihat konteks operasional, tanggung jawab utama, dan fokus kepatuhan regulasinya.',
            filters: {
                all: 'Semua',
                'hse-qa': 'Industri',
                clinical: 'Klinis',
                community: 'Komunitas',
            },
            viewDetail: 'Lihat Studi Kasus',
            modalLabels: {
                context: 'Konteks Operasional',
                responsibilities: 'Tanggung Jawab Utama',
                compliance: 'Fokus Kepatuhan & Standar',
                skills: 'Kompetensi Terkait',
                documentation: 'Dokumentasi Lapangan',
            },
        },
        experiences: [
            {
                id: 'fumindo',
                category: 'hse-qa',
                badge: 'Purnawaktu · QA Industri',
                role: 'Quality Assurance (QA)',
                org: 'PT Fumindo Mandiri Sejahtera',
                period: 'Maret 2026 – Sekarang',
                location: 'Surabaya, Jawa Timur',
                summary:
                    'Mengawasi mutu operasional layanan fumigasi dan pengendalian hama agar selaras dengan standar Badan Karantina Indonesia dan regulasi keselamatan.',
                context:
                    'Berperan sebagai garda pengendalian mutu pada perusahaan jasa fumigasi dan pengendalian hama industri/ekspor-impor yang menuntut kepatuhan ketat terhadap regulasi karantina nasional.',
                responsibilities: [
                    'Memastikan operasional fumigasi dan pengendalian hama sesuai standar Badan Karantina Indonesia serta peraturan yang berlaku.',
                    'Melakukan inspeksi quality assurance secara berkala terhadap aktivitas operasional di lapangan.',
                    'Memverifikasi prosedur kerja (SOP), kelengkapan dokumentasi teknis, dan mutu layanan.',
                    'Mengevaluasi pelaksanaan di lapangan untuk menjamin kepuasan pelanggan dan kepatuhan regulasi.',
                ],
                complianceFocus: 'Standar Badan Karantina Indonesia, Verifikasi SOP, Audit Mutu Internal, Pengendalian Dokumen.',
                skills: ['Quality Assurance (QA)', 'Fumigasi', 'Pengendalian Hama', 'Audit Internal', 'Kepatuhan Regulasi'],
            },
            {
                id: 'japfa',
                category: 'hse-qa',
                badge: 'Magang · K3 / HSE Manufaktur',
                role: 'Magang K3 (HSE)',
                org: 'PT Japfa Comfeed Indonesia Tbk.',
                period: 'Oktober – Desember 2025',
                location: 'Gedangan, Sidoarjo',
                summary:
                    'Mendukung administrasi SMK3, dokumentasi audit internal K3, serta inspeksi keselamatan kerja dan limbah industri di lingkungan manufaktur.',
                context:
                    'Terlibat langsung dalam sistem manajemen keselamatan dan kesehatan kerja (SMK3) di fasilitas manufaktur pakan ternak berskala besar.',
                responsibilities: [
                    'Mendukung administrasi Sistem Manajemen K3 (SMK3) dan penyiapan dokumentasi audit internal.',
                    'Melakukan inspeksi rutin TPS Limbah B3 industri (pelabelan, penyimpanan, penimbangan timbulan, dan pencatatan checklist/logbook limbah B3).',
                    'Melaksanakan inspeksi kesiapan sarana keselamatan kerja (APAR dan Kotak P3K) serta berpartisipasi dalam simulasi tanggap darurat kebakaran (fire hydrant).',
                    'Melaksanakan program keselamatan dan kesehatan kerja (K3) harian bersama tim HSE.',
                    'Mendukung pelaksanaan audit internal K3 dan pemantauan kepatuhan prosedur keselamatan.',
                ],
                complianceFocus: 'SMK3 (PP No. 50 Tahun 2012), Audit Internal K3, Identifikasi Bahaya & Risiko, Pengawasan Limbah Industri.',
                skills: ['K3 (HSE)', 'Dokumentasi SMK3', 'Audit Internal', 'Inspeksi APAR & P3K', 'Tanggap Darurat & Limbah B3', 'Penilaian Risiko'],
                photos: [
                    {
                        src: '/images/experience/japfa-inspeksi-tps-limbah-b3.jpg',
                        title: 'Inspeksi TPS Limbah B3 & Checklist Kepatuhan — PT Japfa Comfeed',
                        caption: 'Pemeriksaan kondisi drum penyimpanan dan pengisian checklist inspeksi rutin di area TPS Limbah B3 PT Japfa Comfeed Indonesia Tbk.',
                    },
                    {
                        src: '/images/experience/japfa-penimbangan-limbah-b3.jpg',
                        title: 'Penimbangan Timbulan Limbah B3 — PT Japfa Comfeed',
                        caption: 'Penimbangan limbah B3 (aki/baterai bekas, filter udara, limbah elektronik) menggunakan timbangan gantung digital untuk pencatatan neraca limbah B3.',
                    },
                    {
                        src: '/images/experience/japfa-inspeksi-apar.jpg',
                        title: 'Inspeksi APAR & Sarana Proteksi Kebakaran — PT Japfa Comfeed',
                        caption: 'Pemeriksaan kelayakan tabung APAR, tekanan, segel, dan kelengkapan kartu inspeksi berkala di area operasional pabrik.',
                    },
                    {
                        src: '/images/experience/japfa-simulasi-fire-hydrant.jpg',
                        title: 'Simulasi Tanggap Darurat Kebakaran (Fire Hydrant) — PT Japfa Comfeed',
                        caption: 'Latihan praktik pengoperasian selang fire hydrant bersama tim HSE dan regu tanggap darurat di area pabrik PT Japfa Comfeed Indonesia Tbk.',
                    },
                    {
                        src: '/images/experience/japfa-inspeksi-kotak-p3k.jpg',
                        title: 'Inspeksi Kelengkapan Kotak P3K — PT Japfa Comfeed',
                        caption: 'Pemeriksaan ketersediaan dan masa kedaluwarsa isi Kotak P3K serta pencatatan checklist kesiapsiagaan pertolongan pertama.',
                    },
                ],
                stories: [
                    {
                        id: 'japfa-limbah-b3',
                        tag: 'Pengelolaan Limbah B3 Industri',
                        title: 'Inspeksi TPS Limbah B3 & Penimbangan Limbah Industri',
                        summary: 'Inspeksi rutin TPS Limbah B3, verifikasi pelabelan dan penyimpanan, serta penimbangan timbulan limbah B3 dengan timbangan digital.',
                        paragraphs: [
                            'Selama magang K3 (HSE) di PT Japfa Comfeed Indonesia Tbk., saya terlibat langsung dalam pengawasan pengelolaan limbah Bahan Berbahaya dan Beracun (B3) industri di fasilitas manufaktur pakan ternak.',
                            'Kegiatan mencakup inspeksi rutin Tempat Penyimpanan Sementara (TPS) Limbah B3 — memeriksa kondisi drum, simbol dan label limbah (seperti aki/baterai bekas, filter udara terkontaminasi, dan limbah elektronik), serta pengisian formulir checklist kepatuhan.',
                            'Selain itu, dilakukan penimbangan timbulan limbah B3 secara akurat menggunakan timbangan gantung digital sebagai data dasar pencatatan logbook dan neraca limbah B3 sesuai ketentuan regulasi lingkungan.',
                        ],
                        takeaway: 'Pencatatan neraca limbah B3 yang akurat dan inspeksi TPS berkala menjamin kepatuhan lingkungan di fasilitas manufaktur.',
                        photos: [
                            {
                                src: '/images/experience/japfa-inspeksi-tps-limbah-b3.jpg',
                                title: 'Inspeksi TPS Limbah B3 & Checklist Kepatuhan — PT Japfa Comfeed',
                                caption: 'Pemeriksaan kondisi drum penyimpanan dan pengisian checklist inspeksi rutin di area TPS Limbah B3 PT Japfa Comfeed Indonesia Tbk.',
                            },
                            {
                                src: '/images/experience/japfa-penimbangan-limbah-b3.jpg',
                                title: 'Penimbangan Timbulan Limbah B3 — PT Japfa Comfeed',
                                caption: 'Penimbangan limbah B3 menggunakan timbangan gantung digital untuk pencatatan neraca limbah B3.',
                            },
                        ],
                    },
                    {
                        id: 'japfa-k3-darurat',
                        tag: 'Kesiapsiagaan K3 & Tanggap Darurat',
                        title: 'Inspeksi APAR, Kotak P3K & Simulasi Fire Hydrant',
                        summary: 'Pemeriksaan berkala Alat Pemadam Api Ringan (APAR) dan Kotak P3K serta keterlibatan dalam simulasi tanggap darurat kebakaran.',
                        paragraphs: [
                            'Dalam mendukung implementasi Sistem Manajemen K3 (SMK3), saya melaksanakan inspeksi rutin sarana keselamatan kerja di area pabrik, meliputi pemeriksaan APAR (tekanan, pin pengaman, selang, dan kartu periksa) serta pengecekan kelengkapan isi dan kedaluwarsa Kotak P3K.',
                            'Saya juga berpartisipasi dalam simulasi tanggap darurat kebakaran bersama tim HSE menggunakan selang fire hydrant untuk memastikan kesiapsiagaan personel dalam menghadapi kondisi darurat di lingkungan manufaktur.',
                        ],
                        takeaway: 'Kesiapan sarana P3K, APAR, dan latihan tanggap darurat yang teratur merupakan fondasi utama budaya K3 di industri.',
                        photos: [
                            {
                                src: '/images/experience/japfa-inspeksi-apar.jpg',
                                title: 'Inspeksi APAR & Sarana Proteksi Kebakaran — PT Japfa Comfeed',
                                caption: 'Pemeriksaan kelayakan tabung APAR, tekanan, segel, dan kartu inspeksi berkala di area pabrik.',
                            },
                            {
                                src: '/images/experience/japfa-inspeksi-kotak-p3k.jpg',
                                title: 'Inspeksi Kelengkapan Kotak P3K — PT Japfa Comfeed',
                                caption: 'Pemeriksaan ketersediaan serta masa kedaluwarsa isi Kotak P3K dan pencatatan checklist kesiapsiagaan.',
                            },
                            {
                                src: '/images/experience/japfa-simulasi-fire-hydrant.jpg',
                                title: 'Simulasi Tanggap Darurat Kebakaran (Fire Hydrant) — PT Japfa Comfeed',
                                caption: 'Latihan praktik pengoperasian selang fire hydrant bersama tim HSE dan regu tanggap darurat di area pabrik.',
                            },
                        ],
                    },
                ],
            },
            {
                id: 'bkk',
                category: 'clinical',
                badge: 'Magang · Kesehatan Karantina',
                role: 'Magang Kesehatan Karantina',
                org: 'Balai Kekarantinaan Kesehatan Kelas I Probolinggo',
                period: 'Februari – Maret 2026',
                location: 'Probolinggo, Jawa Timur',
                summary:
                    'Melaksanakan surveilans, inspeksi kesehatan lingkungan, dan dukungan pencegahan penyakit di pos pemeriksaan kesehatan perbatasan.',
                context:
                    'Mendukung fungsi kekarantinaan kesehatan di pintu masuk wilayah/pelabuhan untuk mencegah keluar-masuknya penyakit menular dan faktor risiko lingkungan.',
                responsibilities: [
                    'Mendukung kegiatan pencegahan dan pengendalian penyakit di pos pemeriksaan kesehatan perbatasan.',
                    'Melaksanakan pemeriksaan sanitasi kapal dan pengawasan kekarantinaan di wilayah kerja Pelabuhan Khusus PLTU Paiton (PLN Nusantara Power) dengan kepatuhan APD lengkap.',
                    'Melakukan inspeksi higiene sanitasi Tempat Pengelolaan Pangan (TPP) dan surveilans vektor kecoa di lingkungan pelabuhan.',
                    'Berpartisipasi dalam surveilans rodent dan pengendalian binatang pembawa penyakit menggunakan perangkap tikus (live trap) untuk memantau faktor risiko penularan penyakit.',
                    'Berpartisipasi dalam pelayanan kesehatan karantina sesuai peraturan nasional yang berlaku.',
                ],
                complianceFocus: 'Regulasi Kekarantinaan Kesehatan Nasional, Surveilans Epidemiologi & Faktor Risiko Lingkungan.',
                skills: ['Kesehatan Karantina', 'Sanitasi Kapal & Pelabuhan', 'Inspeksi TPP & Vektor', 'Surveilans Rodent & Vektor', 'Kepatuhan Regulasi'],
                photos: [
                    {
                        src: '/images/experience/bkk-boarding-pemeriksaan-kapal.jpg',
                        title: 'Boarding & Pemeriksaan Sanitasi Kapal — Wilker PLTU Paiton',
                        caption: 'Proses naik tangga kapal (boarding) dengan APD lengkap (helm keselamatan & life jacket) untuk melaksanakan pemeriksaan sanitasi kapal bersama tim BKK Kelas I Probolinggo.',
                    },
                    {
                        src: '/images/experience/bkk-dermaga-pltu-paiton.jpg',
                        title: 'Pengawasan Kekarantinaan di Dermaga Khusus PLTU Paiton',
                        caption: 'Tim Balai Kekarantinaan Kesehatan Kelas I Probolinggo di area dermaga bongkar muat Pelabuhan Khusus PLTU Paiton.',
                    },
                    {
                        src: '/images/experience/bkk-surveilans-rodent-livetrap.jpg',
                        title: 'Surveilans Rodent (Live Trap) — BKK Kelas I Probolinggo',
                        caption: 'Pelaksanaan surveilans rodent dan pengendalian binatang pembawa penyakit menggunakan perangkap tikus (live trap) bersama tim Balai Kekarantinaan Kesehatan Kelas I Probolinggo.',
                    },
                    {
                        src: '/images/experience/bkk-inspeksi-tpp-pangan.jpg',
                        title: 'Inspeksi Sanitasi Tempat Pengelolaan Pangan (TPP) — Pelabuhan Probolinggo',
                        caption: 'Wawancara dan pemeriksaan higiene sanitasi penjamah makanan serta peralatan di Tempat Pengelolaan Pangan (TPP) wilayah kerja pelabuhan.',
                    },
                    {
                        src: '/images/experience/bkk-surveilans-kecoa-1.jpg',
                        title: 'Pemasangan Perangkap Kecoa (Cockroach Trap) — Area Penyimpanan TPP',
                        caption: 'Pemasangan perangkap vektor kecoa pada titik celah lemari pendingin dan area penyimpanan bahan pangan di sekitar pelabuhan.',
                    },
                    {
                        src: '/images/experience/bkk-surveilans-kecoa-2.jpg',
                        title: 'Surveilans Vektor Kecoa — Area Dapur & Meja Persiapan TPP',
                        caption: 'Pemantauan keberadaan vektor kecoa di area meja persiapan dapur TPP guna mencegah kontaminasi silang pangan.',
                    },
                    {
                        src: '/images/experience/bkk-pln-nusantara-power-paiton.jpg',
                        title: 'Koordinasi Kekarantinaan — PLN Nusantara Power UP Paiton',
                        caption: 'Foto bersama tim BKK Kelas I Probolinggo di depan gedung PLN Nusantara Power Unit Pembangkitan Paiton usai kegiatan pengawasan wilayah kerja.',
                    },
                ],
                stories: [
                    {
                        id: 'bkk-kapal-paiton',
                        tag: 'Kekarantinaan Pelabuhan & Kapal',
                        title: 'Pemeriksaan Sanitasi Kapal & Pengawasan Wilayah Kerja Pelabuhan Khusus PLTU Paiton',
                        summary: 'Pelaksanaan boarding kapal, pemeriksaan sanitasi, dan pengawasan kekarantinaan di Pelabuhan Khusus PLTU Paiton (PLN Nusantara Power) dengan standar APD pelabuhan.',
                        paragraphs: [
                            'Selama magang di Balai Kekarantinaan Kesehatan Kelas I Probolinggo, saya berkesempatan terjun langsung ke wilayah kerja Pelabuhan Khusus PLTU Paiton (PLN Nusantara Power) untuk mendampingi kegiatan pengawasan kekarantinaan kesehatan pelabuhan.',
                            'Kegiatan meliputi proses boarding naik tangga kapal dengan penerapan Alat Pelindung Diri (APD) lengkap seperti helm keselamatan dan life jacket, diikuti pemeriksaan sanitasi kapal serta faktor risiko kesehatan lingkungan di area dermaga.',
                            'Pengalaman ini memperluas wawasan saya mengenai penerapan K3 maritim sekaligus peran krusial kekarantinaan kesehatan di pintu masuk pelabuhan industri berskala besar.',
                        ],
                        takeaway: 'Kepatuhan APD dan inspeksi sanitasi kapal yang cermat menjadi kunci keselamatan petugas serta pencegahan risiko kesehatan di pelabuhan.',
                        photos: [
                            {
                                src: '/images/experience/bkk-boarding-pemeriksaan-kapal.jpg',
                                title: 'Boarding & Pemeriksaan Sanitasi Kapal — Wilker PLTU Paiton',
                                caption: 'Proses naik tangga kapal (boarding) dengan APD lengkap (helm keselamatan & life jacket) untuk melaksanakan pemeriksaan sanitasi kapal.',
                            },
                            {
                                src: '/images/experience/bkk-dermaga-pltu-paiton.jpg',
                                title: 'Pengawasan Kekarantinaan di Dermaga Khusus PLTU Paiton',
                                caption: 'Tim Balai Kekarantinaan Kesehatan Kelas I Probolinggo di area dermaga bongkar muat Pelabuhan Khusus PLTU Paiton.',
                            },
                            {
                                src: '/images/experience/bkk-pln-nusantara-power-paiton.jpg',
                                title: 'Koordinasi Kekarantinaan — PLN Nusantara Power UP Paiton',
                                caption: 'Tim BKK Kelas I Probolinggo di gedung PLN Nusantara Power Unit Pembangkitan Paiton usai kegiatan pengawasan wilayah kerja.',
                            },
                        ],
                    },
                    {
                        id: 'bkk-tpp',
                        tag: 'Higiene Sanitasi Pangan',
                        title: 'Inspeksi Sanitasi Tempat Pengelolaan Pangan (TPP) & Surveilans Kecoa',
                        summary: 'Pemeriksaan kelayakan higiene sanitasi penjamah dan fasilitas pangan serta pemasangan perangkap vektor kecoa di area pelabuhan.',
                        paragraphs: [
                            'Di wilayah kerja pelabuhan Probolinggo, saya turut melaksanakan inspeksi higiene sanitasi Tempat Pengelolaan Pangan (TPP) melalui wawancara langsung dengan pengelola/penjamah pangan serta pengisian formulir penilaian sanitasi.',
                            'Selain pemeriksaan kondisi dapur, air bersih, dan peralatan makan, dilakukan pula surveilans vektor kecoa menggunakan perangkap khusus (cockroach trap) pada titik-titik rawan seperti celah lemari pendingin dan area penyimpanan bahan makanan.',
                        ],
                        takeaway: 'Pengawasan TPP dan pengendalian vektor kecoa secara berkala melindungi keamanan pangan pekerja serta masyarakat di sekitar pelabuhan.',
                        photos: [
                            {
                                src: '/images/experience/bkk-inspeksi-tpp-pangan.jpg',
                                title: 'Inspeksi Sanitasi Tempat Pengelolaan Pangan (TPP) — Pelabuhan Probolinggo',
                                caption: 'Wawancara dan pemeriksaan higiene sanitasi penjamah makanan serta peralatan di TPP wilayah kerja pelabuhan.',
                            },
                            {
                                src: '/images/experience/bkk-surveilans-kecoa-1.jpg',
                                title: 'Pemasangan Perangkap Kecoa — Area Penyimpanan TPP',
                                caption: 'Pemasangan perangkap vektor kecoa pada titik celah lemari pendingin dan area penyimpanan bahan pangan.',
                            },
                            {
                                src: '/images/experience/bkk-surveilans-kecoa-2.jpg',
                                title: 'Surveilans Vektor Kecoa — Area Dapur & Meja Persiapan TPP',
                                caption: 'Pemantauan keberadaan vektor kecoa di area meja persiapan dapur TPP guna mencegah kontaminasi silang pangan.',
                            },
                        ],
                    },
                    {
                        id: 'bkk-rodent',
                        tag: 'Surveilans Vektor & Karantina',
                        title: 'Surveilans Rodent dan Pengendalian Binatang Pembawa Penyakit',
                        summary: 'Partisipasi aktif dalam pemasangan perangkap tikus (live trap) serta pemantauan keberadaan rodent di sekitar area pos pemeriksaan kesehatan perbatasan.',
                        paragraphs: [
                            'Selama menjalani kegiatan magang di Balai Kekarantinaan Kesehatan Kelas I Probolinggo, saya berpartisipasi langsung dalam kegiatan surveilans rodent sebagai bagian dari upaya pencegahan dan pengendalian penyakit.',
                            'Kegiatan ini memberikan kesempatan untuk mengenal praktik pengendalian binatang pembawa penyakit melalui penggunaan perangkap tikus (live trap) serta memahami pentingnya pemantauan keberadaan rodent di lingkungan sekitar.',
                            'Surveilans rodent merupakan aspek penting dalam kesehatan karantina karena keberadaan tikus berkaitan dengan risiko penularan penyakit tertentu, sehingga diperlukan pemantauan dan pengendalian yang tepat terhadap faktor risiko lingkungan.',
                        ],
                        takeaway: 'Mengenali risiko, melakukan pemantauan, dan mencegah sebelum penyakit menyebar melalui pengawasan faktor risiko lingkungan.',
                        photos: [
                            {
                                src: '/images/experience/bkk-surveilans-rodent-livetrap.jpg',
                                title: 'Surveilans Rodent (Live Trap) — BKK Kelas I Probolinggo',
                                caption: 'Pelaksanaan surveilans rodent dan pengendalian binatang pembawa penyakit menggunakan perangkap tikus (live trap) bersama tim Balai Kekarantinaan Kesehatan Kelas I Probolinggo.',
                            },
                        ],
                    },
                ],
            },
            {
                id: 'rsbdh',
                category: 'clinical',
                badge: 'Magang · Sanitasi Rumah Sakit',
                role: 'Magang Sanitarian',
                org: 'RSUD Bhakti Dharma Husada Surabaya',
                period: 'Juni – Juli 2025',
                location: 'Surabaya, Jawa Timur',
                summary:
                    'Inspeksi sanitasi rumah sakit, pemantauan kualitas udara dalam ruangan, pengelolaan limbah B3 & air limbah, serta program PPI.',
                context:
                    'Menjalankan peran sanitarian klinis secara langsung di fasilitas pelayanan kesehatan untuk menciptakan lingkungan rumah sakit yang aman dan sehat bagi pasien, tenaga kesehatan, maupun masyarakat — mencakup pengelolaan limbah B3, inspeksi sanitasi, air limbah, kualitas udara ruangan, dan pengendalian vektor.',
                responsibilities: [
                    'Melakukan inspeksi sanitasi rumah sakit, pengukuran intensitas pencahayaan (lux meter), serta pemantauan partikulat dan kualitas udara dalam ruangan.',
                    'Mendukung pengelolaan limbah B3 medis serta pemantauan Instalasi Pengolahan Air Limbah (IPAL), pengamatan karakteristik fisik, dan pengambilan sampel kualitas air limbah.',
                    'Berpartisipasi dalam pengelolaan dan pemanfaatan limbah organik rumah sakit melalui proses pengomposan menjadi pupuk kompos untuk mendukung keberlanjutan lingkungan.',
                    'Melaksanakan kegiatan pengendalian vektor di area rumah sakit.',
                    'Berpartisipasi dalam program Pencegahan dan Pengendalian Infeksi (PPI) serta manajemen risiko lingkungan.',
                ],
                complianceFocus: 'Baku Mutu Kesehatan Lingkungan RS, Pengelolaan Limbah B3 & IPAL, PPI Nosokomial.',
                skills: ['Sanitasi Rumah Sakit', 'Pengelolaan Limbah B3', 'Pengelolaan Air Limbah', 'Pengomposan Limbah Organik', 'Pengukuran Pencahayaan & Partikulat', 'PPI', 'Manajemen Risiko'],
                photos: [
                    {
                        src: '/images/experience/rsbdh-tps-limbah-b3.jpg',
                        title: 'TPS Limbah B3 — RSUD Bhakti Dharma Husada Surabaya',
                        caption: 'Dokumentasi magang sanitarian di area Tempat Penyimpanan Sementara (TPS) Limbah B3 RSUD Bhakti Dharma Husada Surabaya — pengelolaan limbah B3, inspeksi sanitasi, IPAL, pemantauan kualitas udara ruangan, dan pengendalian vektor.',
                    },
                    {
                        src: '/images/experience/rsbdh-pengukuran-pencahayaan-luxmeter.jpg',
                        title: 'Pengukuran Intensitas Pencahayaan (Lux Meter) — RSUD Bhakti Dharma Husada',
                        caption: 'Pengukuran intensitas pencahayaan menggunakan lux meter di area Nurse Station RSUD Bhakti Dharma Husada Surabaya untuk mengevaluasi kesesuaian pencahayaan lingkungan kerja.',
                    },
                    {
                        src: '/images/experience/rsbdh-pengukuran-partikulat-dapur.jpg',
                        title: 'Pemantauan Partikulat & Kualitas Udara — Area Dapur RSUD Bhakti Dharma Husada',
                        caption: 'Pengukuran partikulat dan pemantauan kualitas udara ruangan di area dapur/instalasi gizi RSUD Bhakti Dharma Husada Surabaya sebagai bagian dari inspeksi kesehatan lingkungan rumah sakit.',
                    },
                    {
                        src: '/images/experience/rsbdh-kompos-pencacahan-organik.jpg',
                        title: 'Pencacahan Limbah Organik — Pembuatan Kompos RSUD BDH',
                        caption: 'Penanganan dan pencacahan sisa sayuran serta bahan organik rumah sakit sebagai bahan baku pembuatan pupuk kompos di RSUD Bhakti Dharma Husada Surabaya.',
                    },
                    {
                        src: '/images/experience/rsbdh-kompos-drum-komposter.jpg',
                        title: 'Pengolahan Kompos pada Drum Komposter — RSUD BDH',
                        caption: 'Pemantauan dan pengoperasian drum komposter dalam proses pengomposan sampah organik untuk mengurangi timbulan limbah rumah sakit secara berkelanjutan.',
                    },
                    {
                        src: '/images/experience/rsbdh-kompos-fermentasi-organik.jpg',
                        title: 'Fermentasi Limbah Organik — Pengomposan Berkelanjutan RSUD BDH',
                        caption: 'Pemantauan proses fermentasi bahan organik menjadi pupuk/kompos sebagai penerapan prinsip pengurangan dan pemanfaatan kembali limbah di RSUD Bhakti Dharma Husada Surabaya.',
                    },
                    {
                        src: '/images/experience/rsbdh-ipal-pengambilan-sampel.jpg',
                        title: 'Pengambilan Sampel & Pengamatan Air Limbah IPAL — RSUD BDH',
                        caption: 'Pengamatan karakteristik fisik air limbah dan pengambilan sampel pemeriksaan kualitas efluen di Instalasi Pengolahan Air Limbah (IPAL) RSUD Bhakti Dharma Husada Surabaya.',
                    },
                    {
                        src: '/images/experience/rsbdh-ipal-pemantauan-instalasi.jpg',
                        title: 'Pemantauan Instalasi Pengolahan Air Limbah (IPAL) — RSUD BDH',
                        caption: 'Pemantauan kondisi unit tangki pengolahan dan bak kontrol Instalasi Pengolahan Air Limbah (IPAL) untuk meminimalkan risiko pencemaran lingkungan rumah sakit.',
                    },
                    {
                        src: '/images/experience/rsbdh-monitoring-pembimbing-akademik.jpg',
                        title: 'Kunjungan & Monitoring Pembimbing Akademik — RSUD BDH',
                        caption: 'Dokumentasi kunjungan, diskusi evaluasi, dan monitoring magang bersama dosen pembimbing Poltekkes Kemenkes Surabaya (Ibu Fitri) dan tim sanitasi RSUD Bhakti Dharma Husada Surabaya.',
                    },
                ],
                stories: [
                    {
                        id: 'rsbdh-b3',
                        tag: 'Pengelolaan Limbah B3',
                        title: 'Pengelolaan Limbah B3 & Sanitasi Lingkungan Rumah Sakit',
                        summary: 'Keterlibatan langsung dalam pemantauan Tempat Penyimpanan Sementara (TPS) Limbah B3, inspeksi sanitasi, dan pengelolaan kondisi lingkungan rumah sakit.',
                        paragraphs: [
                            'Selama menjalani kegiatan magang di RSUD Bhakti Dharma Husada Surabaya, saya terlibat langsung dalam berbagai kegiatan kesehatan lingkungan di fasilitas pelayanan kesehatan, khususnya pengelolaan Limbah Bahan Berbahaya dan Beracun (B3).',
                            'Kegiatan ini mencakup pemahaman alur pengelolaan limbah B3 yang tepat mulai dari pemilahan, penyimpanan sementara di TPS Limbah B3, hingga pemantauan kondisi lingkungan rumah sakit agar tetap aman bagi pasien, tenaga kesehatan, maupun masyarakat.',
                        ],
                        takeaway: 'Kesehatan lingkungan berperan penting dalam menciptakan lingkungan rumah sakit yang aman, sehat, dan patuh terhadap baku mutu.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-tps-limbah-b3.jpg',
                                title: 'TPS Limbah B3 — RSUD Bhakti Dharma Husada Surabaya',
                                caption: 'Dokumentasi magang sanitarian di area Tempat Penyimpanan Sementara (TPS) Limbah B3 RSUD Bhakti Dharma Husada Surabaya.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-lighting',
                        tag: 'Kualitas Lingkungan Kerja',
                        title: 'Pengukuran Intensitas Pencahayaan (Lux Meter) & Partikulat Ruangan',
                        summary: 'Pengukuran intensitas pencahayaan menggunakan lux meter serta pemantauan partikulat udara pada area pelayanan dan dapur rumah sakit.',
                        paragraphs: [
                            'Salah satu kegiatan praktik yang dilakukan adalah pengukuran intensitas pencahayaan dan partikulat pada beberapa area rumah sakit untuk mengetahui tingkat pencahayaan di lingkungan kerja serta mengevaluasi kesesuaiannya dengan kebutuhan aktivitas di setiap ruangan.',
                            'Dalam pelaksanaannya, pengukuran dilakukan menggunakan lux meter dengan memperhatikan titik dan kondisi pencahayaan pada area yang diperiksa seperti Nurse Station serta pemantauan kualitas udara di area instalasi gizi/dapur.',
                        ],
                        takeaway: 'Pencahayaan dan kualitas udara yang memadai mendukung kenyamanan, keselamatan, dan produktivitas tenaga kesehatan.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-pengukuran-pencahayaan-luxmeter.jpg',
                                title: 'Pengukuran Intensitas Pencahayaan (Lux Meter) — RSUD Bhakti Dharma Husada',
                                caption: 'Pengukuran intensitas pencahayaan menggunakan lux meter di area Nurse Station RSUD Bhakti Dharma Husada Surabaya.',
                            },
                            {
                                src: '/images/experience/rsbdh-pengukuran-partikulat-dapur.jpg',
                                title: 'Pemantauan Partikulat & Kualitas Udara — Area Dapur RSUD Bhakti Dharma Husada',
                                caption: 'Pengukuran partikulat dan pemantauan kualitas udara ruangan di area dapur/instalasi gizi RSUD Bhakti Dharma Husada Surabaya.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-compost',
                        tag: 'Keberlanjutan & 3R',
                        title: 'Pemanfaatan Limbah Organik Menjadi Pupuk Kompos',
                        summary: 'Pengolahan sisa bahan organik dan sayuran rumah sakit melalui pencacahan, drum komposter, hingga proses fermentasi menjadi pupuk kompos.',
                        paragraphs: [
                            'Saya juga berpartisipasi dalam pengelolaan sampah organik melalui proses pengomposan, mulai dari penanganan dan pencacahan sisa sayuran serta bahan organik rumah sakit untuk dimanfaatkan sebagai bahan baku pembuatan kompos.',
                            'Melalui pengoperasian drum komposter dan pemantauan fermentasi, penerapan prinsip pengurangan dan pemanfaatan kembali sampah menjadi upaya nyata mendukung pengelolaan lingkungan rumah sakit yang lebih berkelanjutan.',
                        ],
                        takeaway: 'Dari limbah menjadi manfaat: mengoptimalkan sumber daya dan menerapkan prinsip keberlanjutan di fasilitas pelayanan kesehatan.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-kompos-pencacahan-organik.jpg',
                                title: 'Pencacahan Limbah Organik — Pembuatan Kompos RSUD BDH',
                                caption: 'Penanganan dan pencacahan sisa sayuran serta bahan organik rumah sakit sebagai bahan baku pembuatan pupuk kompos.',
                            },
                            {
                                src: '/images/experience/rsbdh-kompos-drum-komposter.jpg',
                                title: 'Pengolahan Kompos pada Drum Komposter — RSUD BDH',
                                caption: 'Pemantauan dan pengoperasian drum komposter dalam proses pengomposan sampah organik secara berkelanjutan.',
                            },
                            {
                                src: '/images/experience/rsbdh-kompos-fermentasi-organik.jpg',
                                title: 'Fermentasi Limbah Organik — Pengomposan Berkelanjutan RSUD BDH',
                                caption: 'Pemantauan proses fermentasi bahan organik menjadi pupuk/kompos di RSUD Bhakti Dharma Husada Surabaya.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-ipal',
                        tag: 'Pengolahan Air Limbah',
                        title: 'Pemantauan Instalasi Pengolahan Air Limbah (IPAL)',
                        summary: 'Pengamatan kondisi unit IPAL, karakteristik fisik efluen, serta pengambilan sampel pemeriksaan kualitas air limbah rumah sakit.',
                        paragraphs: [
                            'Kegiatan praktik lainnya adalah melakukan pengamatan dan pemantauan langsung terhadap Instalasi Pengolahan Air Limbah (IPAL) yang mengolah air limbah hasil aktivitas fasilitas pelayanan kesehatan.',
                            'Melalui kegiatan ini, saya mempelajari pentingnya pemantauan kondisi unit instalasi, pengamatan karakteristik fisik air limbah, serta pengambilan sampel untuk pemeriksaan kualitas efluen sebelum dilepaskan kembali ke lingkungan.',
                        ],
                        takeaway: 'Pengelolaan air limbah membutuhkan pemantauan berkelanjutan, ketelitian, dan kepatuhan terhadap baku mutu lingkungan.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-ipal-pengambilan-sampel.jpg',
                                title: 'Pengambilan Sampel & Pengamatan Air Limbah IPAL — RSUD BDH',
                                caption: 'Pengamatan karakteristik fisik air limbah dan pengambilan sampel pemeriksaan kualitas efluen di IPAL RSUD Bhakti Dharma Husada Surabaya.',
                            },
                            {
                                src: '/images/experience/rsbdh-ipal-pemantauan-instalasi.jpg',
                                title: 'Pemantauan Instalasi Pengolahan Air Limbah (IPAL) — RSUD BDH',
                                caption: 'Pemantauan kondisi unit tangki pengolahan dan bak kontrol Instalasi Pengolahan Air Limbah (IPAL) rumah sakit.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-monitoring',
                        tag: 'Evaluasi & Pendampingan',
                        title: 'Kunjungan dan Monitoring Pembimbing Akademik',
                        summary: 'Sesi evaluasi perkembangan praktik lapangan bersama dosen pembimbing Poltekkes Kemenkes Surabaya (Ibu Fitri) dan pembimbing lahan RSUD BDH.',
                        paragraphs: [
                            'Momen berkesan lainnya adalah kunjungan dan monitoring dari dosen pembimbing Poltekkes Kemenkes Surabaya, Ibu Fitri, untuk berdiskusi, menyampaikan perkembangan kegiatan magang, serta melakukan evaluasi terhadap praktik lapangan.',
                            'Melalui pendampingan ini, kami memperoleh arahan, masukan, dan penguatan pemahaman dalam menghubungkan teori Kesehatan Lingkungan dengan implementasi nyata dan komunikasi profesional di fasilitas pelayanan kesehatan.',
                        ],
                        takeaway: 'Magang menjembatani teori akademik dengan praktik lapangan serta membangun komunikasi profesional di dunia kerja.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-monitoring-pembimbing-akademik.jpg',
                                title: 'Kunjungan & Monitoring Pembimbing Akademik — RSUD BDH',
                                caption: 'Dokumentasi kunjungan, diskusi evaluasi, dan monitoring magang bersama dosen pembimbing Poltekkes Kemenkes Surabaya (Ibu Fitri).',
                            },
                        ],
                    },
                ],
            },
            {
                id: 'benowo',
                category: 'community',
                badge: 'Magang · Kesling Masyarakat',
                role: 'Magang Sanitarian',
                org: 'Puskesmas Benowo',
                period: 'Mei – Juli 2025',
                location: 'Surabaya, Jawa Timur',
                summary:
                    'Penilaian sanitasi lingkungan permukiman, pengendalian vektor berbasis masyarakat, epidemiologi lingkungan, dan edukasi publik.',
                context:
                    'Mengimplementasikan program kesehatan lingkungan promotif dan preventif di tingkat layanan kesehatan primer.',
                responsibilities: [
                    'Melakukan penilaian sanitasi lingkungan permukiman warga.',
                    'Melaksanakan pengukuran kepadatan lalat menggunakan fly grill serta inspeksi kesehatan lingkungan (IKL) pasar tradisional.',
                    'Mendukung program pengendalian vektor penyakit berbasis masyarakat.',
                    'Melaksanakan kegiatan epidemiologi lingkungan.',
                    'Memberikan edukasi kesehatan lingkungan kepada masyarakat.',
                ],
                complianceFocus: 'Sanitasi Total Berbasis Masyarakat (STBM), Pengendalian Vektor, Promosi Kesehatan Lingkungan.',
                skills: ['Sanitasi Lingkungan', 'Pengukuran Fly Grill & IKL Pasar', 'Epidemiologi Lingkungan', 'Pengendalian Vektor', 'Edukasi Masyarakat'],
                photos: [
                    {
                        src: '/images/experience/benowo-pengukuran-kepadatan-lalat-flygrill.jpg',
                        title: 'Pengukuran Kepadatan Lalat (Fly Grill) & IKL Pasar — Puskesmas Benowo',
                        caption: 'Pengukuran indeks kepadatan lalat menggunakan fly grill dan inspeksi kesehatan lingkungan di area pasar tradisional wilayah kerja Puskesmas Benowo.',
                    },
                    {
                        src: '/images/experience/benowo-edukasi-wawancara-warga.jpg',
                        title: 'Wawancara Sanitasi & Edukasi Kesehatan Lingkungan Warga — Benowo',
                        caption: 'Kegiatan wawancara penilaian sanitasi permukiman dan edukasi perilaku hidup bersih serta sehat bersama warga dan kader di wilayah Benowo.',
                    },
                ],
                stories: [
                    {
                        id: 'benowo-flygrill',
                        tag: 'Pengendalian Vektor & IKL Pasar',
                        title: 'Pengukuran Kepadatan Lalat (Fly Grill) & Inspeksi Sanitasi Pasar',
                        summary: 'Pengukuran tingkat kepadatan vektor lalat menggunakan metode fly grill serta inspeksi kesehatan lingkungan fasilitas pasar tradisional.',
                        paragraphs: [
                            'Selama magang sanitarian di Puskesmas Benowo, Surabaya Barat, saya terlibat dalam kegiatan inspeksi kesehatan lingkungan (IKL) tempat-tempat umum, termasuk pasar tradisional di wilayah kerja puskesmas.',
                            'Salah satu metode pemeriksaan lapangan yang dilakukan adalah pengukuran kepadatan lalat menggunakan alat fly grill pada area penjualan bahan pangan untuk menilai tingkat risiko vektor dan kebersihan lingkungan pasar.',
                        ],
                        takeaway: 'Pemantauan kepadatan vektor lalat secara berkala membantu mencegah penyebaran penyakit berbasis lingkungan di fasilitas umum.',
                        photos: [
                            {
                                src: '/images/experience/benowo-pengukuran-kepadatan-lalat-flygrill.jpg',
                                title: 'Pengukuran Kepadatan Lalat (Fly Grill) & IKL Pasar — Puskesmas Benowo',
                                caption: 'Pengukuran indeks kepadatan lalat menggunakan fly grill dan inspeksi kesehatan lingkungan di area pasar tradisional wilayah kerja Puskesmas Benowo.',
                            },
                        ],
                    },
                    {
                        id: 'benowo-edukasi',
                        tag: 'Sanitasi Permukiman & Edukasi',
                        title: 'Wawancara Sanitasi Permukiman & Edukasi Kesehatan Lingkungan Warga',
                        summary: 'Pendataan kondisi sanitasi rumah tangga dan penyuluhan langsung kepada warga serta kader kesehatan di wilayah kerja Puskesmas Benowo.',
                        paragraphs: [
                            'Selain inspeksi fasilitas umum, saya melaksanakan penilaian sanitasi lingkungan permukiman warga melalui wawancara terstruktur dan observasi lapangan.',
                            'Kegiatan ini dipadukan dengan edukasi kesehatan lingkungan mengenai Sanitasi Total Berbasis Masyarakat (STBM), pengelolaan sampah rumah tangga, serta pencegahan faktor risiko penyakit di tingkat komunitas.',
                        ],
                        takeaway: 'Pendekatan promotif dan edukasi langsung kepada warga memperkuat kemandirian masyarakat dalam menjaga kesehatan lingkungan.',
                        photos: [
                            {
                                src: '/images/experience/benowo-edukasi-wawancara-warga.jpg',
                                title: 'Wawancara Sanitasi & Edukasi Kesehatan Lingkungan Warga — Benowo',
                                caption: 'Kegiatan wawancara penilaian sanitasi permukiman dan edukasi perilaku hidup bersih serta sehat bersama warga dan kader di wilayah Benowo.',
                            },
                        ],
                    },
                ],
            },
        ],
        researchSection: {
            eyebrow: 'PROYEK RISET UNGGULAN · SKRIPSI NILAI A',
            title: 'Spatial Mapping and Characterization of Soil Microplastics Based on Land Use Types in Pakal District',
            subtitle:
                'Penelitian kuantitatif & spasial untuk memetakan sebaran, kelimpahan, dan karakteristik polimer mikroplastik tanah berdasarkan tipe penggunaan lahan di Kecamatan Pakal, Surabaya.',
            steps: [
                { num: '01', title: 'Pengambilan Sampel Berbasis Lahan', desc: 'Penentuan titik sampling representatif berdasarkan variasi tata guna lahan di Kecamatan Pakal.' },
                { num: '02', title: 'Ekstraksi & Analisis Mikroplastik', desc: 'Preparasi sampel tanah, pemisahan densitas, dan identifikasi morfologi partikel mikroplastik.' },
                { num: '03', title: 'Karakterisasi Polimer (FTIR)', desc: 'Identifikasi jenis polimer plastik menggunakan spektroskopi Fourier-Transform Infrared (FTIR).' },
                { num: '04', title: 'Pemetaan GIS & Uji Statistik', desc: 'Visualisasi spasial menggunakan QGIS & ArcGIS Pro serta analisis statistik di RStudio.' },
            ],
            tools: ['QGIS', 'ArcGIS Pro', 'RStudio', 'FTIR Spectroscopy', 'Microplastic Analysis', 'Statistical Data Analysis'],
        },
        educationSection: {
            eyebrow: 'LATAR BELAKANG AKADEMIK',
            title: 'Pendidikan & Mata Kuliah Unggulan',
            degree: 'Sarjana Terapan Kesehatan (S.Tr.Kes) — Sanitasi Lingkungan',
            school: 'Politeknik Kesehatan Kementerian Kesehatan Surabaya',
            period: '2022 – 2026 · Lulus 14 September 2026',
            gpa: 'IPK 3,59 / 4,00 · Predikat: Dengan Pujian (Cum Laude) · 144 SKS',
            coursesTitle: 'Mata Kuliah Relevan K3, Mutu & Lingkungan (Nilai A)',
            courses: [
                'Sanitasi Industri & SMK3',
                'Keselamatan dan Kesehatan Kerja (K3)',
                'Manajemen Pengendalian Mutu',
                'Manajemen Risiko Lingkungan',
                'Penyidikan Lingkungan',
                'Sanitasi Rumah Sakit',
                'Penyehatan Udara (A & B)',
                'Praktek Kerja Lapangan (PKL)',
                'Skripsi (Riset Mikroplastik & GIS)',
            ],
            langTitle: 'Bahasa & Keterampilan Interpersonal',
            languages: [
                { name: 'Bahasa Indonesia', level: 'Bahasa Ibu (Native)' },
                { name: 'Bahasa Inggris', level: 'EPT / TOEFL Prediction 540' },
            ],
            softSkills: ['Kepemimpinan', 'Komunikasi', 'Public Speaking', 'Pemecahan Masalah', 'Berpikir Kritis', 'Kerja Sama Tim', 'Manajemen Waktu', 'Adaptabilitas', 'Ketelitian'],
            galleryTitle: 'Momen Wisuda — Class of 2026',
            gallerySubtitle: 'Klik foto untuk membuka tampilan Quick Look.',
            gallery: [
                { src: '/images/grad-portrait.jpg', title: 'Aprilia Dwi Nadiana, S.Tr.Kes', caption: 'Wisuda Sarjana Terapan Kesehatan Lingkungan · Poltekkes Kemenkes Surabaya 2026' },
                { src: '/images/grad-banner.jpg', title: 'Bachelor of Environmental Health', caption: 'Selempang kelulusan resmi · Predikat Dengan Pujian (IPK 3,59)' },
                { src: '/images/grad-toga.jpg', title: 'Potret Toga Wisuda', caption: 'Dokumentasi resmi kelulusan Class of 2026' },
                { src: '/images/grad-candid.jpg', title: 'Momen Selebrasi Kelulusan', caption: 'Politeknik Kesehatan Kemenkes Surabaya' },
            ],
            credentialsTitle: 'Sertifikasi & Kredensial Resmi',
            credentials: [
                {
                    id: 'serkom',
                    badge: 'KKNI Level 6 · BSrE-BSSN',
                    title: 'Sertifikat Kompetensi Tenaga Sanitasi Lingkungan',
                    issuer: 'Kolegium Kesehatan Lingkungan & Poltekkes Kemenkes Surabaya',
                    date: '07 Sep 2026',
                    detail: 'Lulus Uji Kompetensi · No. 002265/K065/B05/07/09/2026',
                    pdfUrl: undefined,
                    imageSrc: '/images/certs/serkom-tsl-level6.jpg',
                    actionLabel: 'Lihat Sertifikat',
                },
                {
                    id: 'ept',
                    badge: 'Skor 540',
                    title: 'English Proficiency Test (TOEFL ITP Prediction)',
                    issuer: 'Poltekkes Kemenkes Surabaya',
                    date: '22 Apr 2026',
                    detail: 'Listening 49 · Structure 59 · Reading 54 (Berlaku 2 tahun)',
                    imageSrc: '/images/certs/ept-toefl-540.jpg',
                    actionLabel: 'Lihat Sertifikat',
                },
                {
                    id: 'ijazah',
                    badge: 'Sarjana Terapan',
                    title: 'Ijazah Sarjana Terapan Kesehatan (S.Tr.Kes)',
                    issuer: 'Poltekkes Kemenkes Surabaya',
                    date: '24 Sep 2026',
                    detail: 'Program Studi Sanitasi Lingkungan · Lulus 14 Sep 2026',
                    imageSrc: '/images/certs/ijazah-strkes.jpg',
                    actionLabel: 'Lihat Ijazah',
                },
                {
                    id: 'webinar-risiko-lingkungan-2025',
                    badge: 'Webinar · 4 JPL',
                    title: 'Pengembangan Sistem Manajemen Risiko Kualitas Lingkungan Kerja Berkelanjutan',
                    issuer: 'UPK SDM Kesehatan Surabaya & Poltekkes Kemenkes Surabaya',
                    date: '28 Mei 2025',
                    detail: 'Peserta Angkatan 1 (27–28 Mei 2025) · No. DP.04.04/F.XVI.1/4474/2025',
                    imageSrc: '/images/certs/webinar-manajemen-risiko-lingkungan-kerja-2025.jpg',
                    actionLabel: 'Lihat Sertifikat',
                },
            ],
        },
        leadershipSection: {
            eyebrow: 'KEPEMIMPINAN & PENGHARGAAN',
            title: 'Organisasi, Prestasi & Kontribusi Kampus',
            items: [
                {
                    year: '2023 – 2025',
                    title: 'Juara 1 & Ketua Duta Kesehatan Lingkungan',
                    org: 'Poltekkes Kemenkes Surabaya',
                    desc: 'Memimpin perencanaan organisasi, promosi kesadaran kesehatan lingkungan, serta menjalin kerja sama dengan dosen dan mitra eksternal.',
                    highlight: true,
                },
                {
                    year: '2023 – 2024',
                    title: 'Pemenang Favorit & Bendahara Ikatan Putra Putri Poltekkes',
                    org: 'Poltekkes Kemenkes Surabaya',
                    desc: 'Mewakili institusi dalam kegiatan publik serta mengelola anggaran dan laporan keuangan organisasi secara akuntabel.',
                },
                {
                    year: '2022 – 2023',
                    title: 'Ketua Organisasi Bola Voli Putri',
                    org: 'Unit Kegiatan Mahasiswa',
                    desc: 'Memimpin anggota organisasi, mengoordinasikan kegiatan tahunan, dan menyusun program pengembangan tim.',
                },
                {
                    year: '2023 – 2024',
                    title: 'Bendahara Panitia Class Meeting Kampus',
                    org: 'Kemahasiswaan Poltekkes',
                    desc: 'Mengelola anggaran kepanitiaan dan menyusun laporan pertanggungjawaban keuangan kegiatan.',
                },
            ],
        },
        contactSection: {
            eyebrow: 'MARI TERHUBUNG',
            title: 'Siap Berkontribusi di Tim HSE / K3 & Quality Assurance Anda',
            desc: 'Terbuka untuk diskusi peluang kerja purnawaktu, proyek kepatuhan K3/SMK3, maupun kolaborasi di bidang Quality Assurance dan Kesehatan Lingkungan.',
            emailLabel: 'Email Profesional',
            copyBtn: 'Salin Email',
            copied: 'Email disalin!',
            waLabel: 'WhatsApp',
            waBtn: 'Chat via WhatsApp',
            liLabel: 'LinkedIn',
            liBtn: 'Kunjungi Profil LinkedIn',
            locLabel: 'Domisili',
            footerNote: 'Portofolio Profesional K3 (HSE) & Quality Assurance.',
        },
    },

    en: {
        pageTitle: 'Aprilia Dwi Nadiana, S.Tr.Kes — HSE & Quality Assurance Portfolio',
        topbar: {
            breadcrumb: 'Aprilia Portfolio',
            print: 'PDF',
            lightMode: 'Light Mode',
            darkMode: 'Dark Mode',
        },
        sidebar: {
            searchPlaceholder: 'Filter topics...',
            groups: [
                {
                    title: 'Overview',
                    items: [
                        { id: 'overview', label: 'Profile' },
                        { id: 'competencies', label: 'Skills' },
                    ],
                },
                {
                    title: 'Experience',
                    items: [
                        { id: 'experience', label: 'Experience' },
                    ],
                },
                {
                    title: 'Research & Academics',
                    items: [
                        { id: 'research', label: 'Research' },
                        { id: 'education', label: 'Education' },
                    ],
                },
                {
                    title: 'Leadership & Contact',
                    items: [
                        { id: 'leadership', label: 'Leadership' },
                        { id: 'contact', label: 'Contact' },
                    ],
                },
            ],
        },
        hero: {
            eyebrow: 'ENVIRONMENTAL HEALTH · HSE (K3) · QUALITY ASSURANCE',
            statusBadge: 'Open to HSE (K3) & Quality Assurance Roles',
            headline: 'Quality Assurance & Industrial HSE Specialist',
            subheadline:
                'Bachelor of Applied Science in Environmental Health (Cum Laude, GPA 3.59) with hands-on experience in fumigation Quality Assurance, manufacturing SMK3 & internal safety audits, and environmental risk management.',
            ctaPrimary: 'Explore HSE & QA Experience',
            ctaSecondary: 'Contact Me',
            photoModeGrad: 'Graduation',
            photoModeFormal: 'Formal',
            floatBadge1: 'S.Tr.Kes · Cum Laude 3.59',
            floatBadge2: 'QA & SMK3 Compliance',
        },
        kpis: [
            { value: '3.59 / 4.00', label: 'Cum Laude GPA', sub: 'Poltekkes Kemenkes Surabaya' },
            { value: '5 Sectors', label: 'Field Experience', sub: 'QA, Manufacturing, Quarantine, Hospital, Community' },
            { value: 'SMK3 & QA', label: 'Compliance & Audit', sub: 'SOP, HIRA, B3 Waste & Quarantine' },
            { value: 'QGIS · R · FTIR', label: 'Research & Analytics', sub: 'Spatial Mapping & Polymer Analysis' },
        ],
        competenciesSection: {
            eyebrow: 'CORE PILLARS',
            title: 'HSE, Quality Assurance & Environmental Health Expertise',
            desc: 'Combining industrial regulatory compliance, operational quality assurance, clinical sanitation, and GIS-based environmental data analytics.',
        },
        competencies: [
            {
                id: 'hse',
                tag: 'Industrial Priority',
                title: 'Industrial HSE (K3) & SMK3',
                desc: 'Workplace safety supervision, SMK3 administration, hazard identification & risk assessment (HIRA), and industrial waste inspection.',
                items: [
                    'SMK3 Administration & Documentation',
                    'Internal HSE Audit',
                    'Hazard Identification & Risk Assessment',
                    'Workplace Safety & Industrial Waste Inspection',
                ],
            },
            {
                id: 'qa',
                tag: 'Operations & Quality',
                title: 'Quality Assurance & Regulatory Compliance',
                desc: 'Ensuring fumigation and pest control operations comply with SOPs, Indonesian Quarantine Agency standards, and customer satisfaction.',
                items: [
                    'Fumigation & Pest Control QA',
                    'Indonesian Quarantine Agency Standards',
                    'SOP Verification & Document Control',
                    'Field Quality & Compliance Evaluation',
                ],
            },
            {
                id: 'eh',
                tag: 'Sanitation & Clinical',
                title: 'Environmental Health, B3 Waste & Hospital',
                desc: 'Hazardous (B3) & wastewater management, indoor air quality monitoring, hospital infection prevention & control (IPC), and quarantine surveillance.',
                items: [
                    'Hazardous (B3) & Wastewater Management',
                    'Hospital Sanitation & Indoor Air Quality',
                    'Infection Prevention & Control (IPC)',
                    'Border Health Quarantine Surveillance',
                ],
            },
            {
                id: 'gis',
                tag: 'Research & Analytics',
                title: 'Environmental Research, GIS & Data Analytics',
                desc: 'Spatial mapping of environmental contamination, polymer characterization via FTIR spectroscopy, and statistical data analysis.',
                items: [
                    'QGIS & ArcGIS Pro (Spatial Mapping)',
                    'RStudio & Statistical Data Analysis',
                    'FTIR Spectroscopy & Microplastic Analysis',
                    'Microsoft Office (Advanced Excel) & Reporting',
                ],
            },
        ],
        experienceSection: {
            eyebrow: 'PROFESSIONAL TRACK RECORD',
            title: 'Cross-Sector Work & Internship Experience',
            desc: 'Click any card to inspect the operational context, key responsibilities, and regulatory compliance focus.',
            filters: {
                all: 'All',
                'hse-qa': 'Industrial',
                clinical: 'Clinical',
                community: 'Community',
            },
            viewDetail: 'View Case Study',
            modalLabels: {
                context: 'Operational Context',
                responsibilities: 'Key Responsibilities',
                compliance: 'Compliance & Standards Focus',
                skills: 'Related Competencies',
                documentation: 'Field Documentation',
            },
        },
        experiences: [
            {
                id: 'fumindo',
                category: 'hse-qa',
                badge: 'Full-time · Industrial QA',
                role: 'Quality Assurance (QA)',
                org: 'PT Fumindo Mandiri Sejahtera',
                period: 'March 2026 – Present',
                location: 'Surabaya, East Java',
                summary:
                    'Overseeing operational quality assurance in fumigation and pest control services to ensure compliance with Indonesian Quarantine Agency standards.',
                context:
                    'Serving as the quality assurance lead for an industrial fumigation and pest control provider where strict adherence to national quarantine regulations and service SOPs is critical.',
                responsibilities: [
                    'Ensure fumigation and pest control operations comply with Indonesian Quarantine Agency standards and applicable regulations.',
                    'Conduct periodic quality assurance inspections across field operational activities.',
                    'Verify work procedures (SOP), technical documentation completeness, and service quality.',
                    'Evaluate field execution to guarantee customer satisfaction and regulatory compliance.',
                ],
                complianceFocus: 'Indonesian Quarantine Agency Standards, SOP Verification, Internal Quality Audit, Document Control.',
                skills: ['Quality Assurance (QA)', 'Fumigation', 'Pest Control', 'Internal Audits', 'Regulatory Compliance'],
            },
            {
                id: 'japfa',
                category: 'hse-qa',
                badge: 'Internship · Manufacturing HSE',
                role: 'HSE (K3) Intern',
                org: 'PT Japfa Comfeed Indonesia Tbk.',
                period: 'October – December 2025',
                location: 'Gedangan, Sidoarjo',
                summary:
                    'Supported SMK3 administration, internal HSE audit documentation, workplace safety inspections, and industrial waste monitoring.',
                context:
                    'Embedded within the Health, Safety, and Environment (HSE) team at a large-scale industrial feed manufacturing facility.',
                responsibilities: [
                    'Supported SMK3 (Occupational Safety & Health Management System) administration and internal audit documentation.',
                    'Conducted routine industrial Hazardous Waste (TPS Limbah B3) inspections, labeling verification, digital weighing, and logbook checklist recording.',
                    'Performed workplace safety readiness inspections (fire extinguishers/APAR and First Aid boxes) and participated in fire hydrant emergency response drills.',
                    'Executed daily occupational safety and health (K3) programs alongside the HSE team.',
                    'Assisted in internal K3 audits and safety compliance verification.',
                ],
                complianceFocus: 'SMK3 (PP No. 50/2012), Internal K3 Audit, Hazard & Risk Identification, Industrial Waste Inspection.',
                skills: ['HSE (K3)', 'SMK3 Documentation', 'Internal Audit', 'APAR & First Aid Inspection', 'Emergency Drill & B3 Waste', 'Risk Assessment'],
                photos: [
                    {
                        src: '/images/experience/japfa-inspeksi-tps-limbah-b3.jpg',
                        title: 'Industrial B3 Waste Storage Inspection & Checklist — PT Japfa Comfeed',
                        caption: 'Inspecting hazardous waste drums and completing routine compliance checklists at the TPS Limbah B3 facility of PT Japfa Comfeed Indonesia Tbk.',
                    },
                    {
                        src: '/images/experience/japfa-penimbangan-limbah-b3.jpg',
                        title: 'Hazardous (B3) Waste Weighing — PT Japfa Comfeed',
                        caption: 'Weighing industrial B3 waste (used batteries, contaminated air filters, e-waste) using a digital crane scale for B3 waste balance logging.',
                    },
                    {
                        src: '/images/experience/japfa-inspeksi-apar.jpg',
                        title: 'Fire Extinguisher (APAR) Inspection — PT Japfa Comfeed',
                        caption: 'Checking fire extinguisher pressure gauges, safety seals, and monthly inspection tags across manufacturing zones.',
                    },
                    {
                        src: '/images/experience/japfa-simulasi-fire-hydrant.jpg',
                        title: 'Fire Hydrant Emergency Response Drill — PT Japfa Comfeed',
                        caption: 'Hands-on fire hydrant hose handling drill with the plant HSE and emergency response team at PT Japfa Comfeed Indonesia Tbk.',
                    },
                    {
                        src: '/images/experience/japfa-inspeksi-kotak-p3k.jpg',
                        title: 'First Aid Box (P3K) Inspection — PT Japfa Comfeed',
                        caption: 'Auditing first aid kit stock availability, expiration dates, and monthly readiness checklists.',
                    },
                ],
                stories: [
                    {
                        id: 'japfa-limbah-b3',
                        tag: 'Industrial B3 Waste Management',
                        title: 'TPS Limbah B3 Inspection & Hazardous Waste Weighing',
                        summary: 'Routine industrial B3 waste storage inspections, hazard labeling verification, and digital crane-scale weighing for waste balance logging.',
                        paragraphs: [
                            'During my HSE (K3) internship at PT Japfa Comfeed Indonesia Tbk., I was directly involved in industrial Hazardous and Toxic Waste (B3) oversight at a large-scale feed manufacturing plant.',
                            'Daily duties included inspecting the Temporary Hazardous Waste Storage (TPS Limbah B3) — checking drum integrity, hazard symbols and labels (used batteries, contaminated air filters, e-waste), and completing compliance checklists.',
                            'I also performed accurate digital weighing of generated B3 waste to maintain regulatory waste balance records and environmental audit readiness.',
                        ],
                        takeaway: 'Accurate B3 waste balance logging and routine TPS inspections ensure continuous environmental compliance in manufacturing.',
                        photos: [
                            {
                                src: '/images/experience/japfa-inspeksi-tps-limbah-b3.jpg',
                                title: 'Industrial B3 Waste Storage Inspection & Checklist — PT Japfa Comfeed',
                                caption: 'Inspecting hazardous waste drums and completing routine compliance checklists at the TPS Limbah B3 facility.',
                            },
                            {
                                src: '/images/experience/japfa-penimbangan-limbah-b3.jpg',
                                title: 'Hazardous (B3) Waste Weighing — PT Japfa Comfeed',
                                caption: 'Weighing industrial B3 waste using a digital crane scale for B3 waste balance logging.',
                            },
                        ],
                    },
                    {
                        id: 'japfa-k3-darurat',
                        tag: 'HSE Readiness & Emergency Drill',
                        title: 'Fire Extinguisher (APAR), First Aid Box Inspection & Fire Hydrant Drill',
                        summary: 'Periodic safety equipment audits (APAR & First Aid kits) paired with hands-on fire hydrant emergency response drills.',
                        paragraphs: [
                            'To support SMK3 implementation, I conducted routine workplace safety equipment inspections across plant areas, verifying fire extinguisher (APAR) pressure, pins, hoses, and tags, as well as First Aid (P3K) box contents and expiration dates.',
                            'I also joined the plant HSE team in fire hydrant emergency response drills to reinforce rapid coordination and industrial fire readiness.',
                        ],
                        takeaway: 'Reliable safety equipment inspections and regular emergency drills form the backbone of industrial HSE culture.',
                        photos: [
                            {
                                src: '/images/experience/japfa-inspeksi-apar.jpg',
                                title: 'Fire Extinguisher (APAR) Inspection — PT Japfa Comfeed',
                                caption: 'Checking fire extinguisher pressure gauges, safety seals, and monthly inspection tags across manufacturing zones.',
                            },
                            {
                                src: '/images/experience/japfa-inspeksi-kotak-p3k.jpg',
                                title: 'First Aid Box (P3K) Inspection — PT Japfa Comfeed',
                                caption: 'Auditing first aid kit stock availability, expiration dates, and monthly readiness checklists.',
                            },
                            {
                                src: '/images/experience/japfa-simulasi-fire-hydrant.jpg',
                                title: 'Fire Hydrant Emergency Response Drill — PT Japfa Comfeed',
                                caption: 'Hands-on fire hydrant hose handling drill with the plant HSE and emergency response team.',
                            },
                        ],
                    },
                ],
            },
            {
                id: 'bkk',
                category: 'clinical',
                badge: 'Internship · Health Quarantine',
                role: 'Health Quarantine Intern',
                org: 'Balai Kekarantinaan Kesehatan Kelas I Probolinggo',
                period: 'February – March 2026',
                location: 'Probolinggo, East Java',
                summary:
                    'Executed environmental health surveillance, inspections, and disease prevention support at border health checkpoints.',
                context:
                    'Supported port and border health quarantine operations to prevent communicable disease transmission and environmental health risks.',
                responsibilities: [
                    'Supported disease prevention and control activities at border health checkpoints.',
                    'Conducted ship sanitation boarding inspections and port quarantine oversight at the PLTU Paiton Special Port (PLN Nusantara Power) under full PPE compliance.',
                    'Performed food hygiene & sanitation inspections at Food Establishments (TPP) and cockroach vector surveillance across port zones.',
                    'Participated in rodent surveillance and disease-vector control using live traps to monitor environmental disease transmission risks.',
                    'Participated in health quarantine services in accordance with national regulations.',
                ],
                complianceFocus: 'National Health Quarantine Regulations, Epidemiological & Environmental Risk Surveillance.',
                skills: ['Health Quarantine', 'Ship & Port Sanitation', 'Food Establishment & Vector Inspection', 'Rodent & Vector Surveillance', 'Regulatory Compliance'],
                photos: [
                    {
                        src: '/images/experience/bkk-boarding-pemeriksaan-kapal.jpg',
                        title: 'Ship Boarding & Sanitation Inspection — PLTU Paiton Port',
                        caption: 'Boarding a vessel via gangway ladder with full PPE (safety helmet & life jacket) to conduct ship sanitation inspection with BKK Class I Probolinggo.',
                    },
                    {
                        src: '/images/experience/bkk-dermaga-pltu-paiton.jpg',
                        title: 'Port Quarantine Oversight at PLTU Paiton Special Jetty',
                        caption: 'BKK Class I Probolinggo field team at the PLTU Paiton coal-handling jetty.',
                    },
                    {
                        src: '/images/experience/bkk-surveilans-rodent-livetrap.jpg',
                        title: 'Rodent Surveillance (Live Trap) — BKK Class I Probolinggo',
                        caption: 'Field rodent surveillance and disease-carrying vector control using live traps with the Health Quarantine Office (BKK) Class I Probolinggo team.',
                    },
                    {
                        src: '/images/experience/bkk-inspeksi-tpp-pangan.jpg',
                        title: 'Food Establishment (TPP) Sanitation Inspection — Probolinggo Port',
                        caption: 'Interviewing food handlers and inspecting food hygiene, utensils, and sanitation compliance at a port-area Food Establishment (TPP).',
                    },
                    {
                        src: '/images/experience/bkk-surveilans-kecoa-1.jpg',
                        title: 'Cockroach Trap Placement — TPP Cold Storage Area',
                        caption: 'Setting cockroach vector traps near refrigerator gaps and food storage zones at a port food establishment.',
                    },
                    {
                        src: '/images/experience/bkk-surveilans-kecoa-2.jpg',
                        title: 'Cockroach Vector Surveillance — Kitchen & Prep Counter',
                        caption: 'Monitoring cockroach vector activity around kitchen preparation counters to prevent food cross-contamination.',
                    },
                    {
                        src: '/images/experience/bkk-pln-nusantara-power-paiton.jpg',
                        title: 'Port Quarantine Coordination — PLN Nusantara Power UP Paiton',
                        caption: 'Group photo with the BKK Class I Probolinggo team in front of PLN Nusantara Power Paiton Power Generation Unit after port inspection duties.',
                    },
                ],
                stories: [
                    {
                        id: 'bkk-kapal-paiton',
                        tag: 'Port & Vessel Quarantine',
                        title: 'Ship Sanitation Inspection & PLTU Paiton Special Port Oversight',
                        summary: 'Vessel gangway boarding, ship sanitation checks, and port health quarantine supervision at PLTU Paiton Special Port (PLN Nusantara Power) with full PPE.',
                        paragraphs: [
                            'During my internship at BKK Class I Probolinggo, I joined field operations at the PLTU Paiton Special Port (PLN Nusantara Power) to support port health quarantine oversight.',
                            'Activities included boarding vessels via gangway ladders wearing full marine PPE (safety helmet and life jacket), followed by ship sanitation inspections and environmental health risk checks along the jetty.',
                            'This experience broadened my understanding of maritime occupational safety (HSE) and the vital role of health quarantine at major industrial port entry points.',
                        ],
                        takeaway: 'Strict PPE compliance and thorough ship sanitation inspections safeguard both inspectors and port public health.',
                        photos: [
                            {
                                src: '/images/experience/bkk-boarding-pemeriksaan-kapal.jpg',
                                title: 'Ship Boarding & Sanitation Inspection — PLTU Paiton Port',
                                caption: 'Boarding a vessel via gangway ladder with full PPE (safety helmet & life jacket) to conduct ship sanitation inspection.',
                            },
                            {
                                src: '/images/experience/bkk-dermaga-pltu-paiton.jpg',
                                title: 'Port Quarantine Oversight at PLTU Paiton Special Jetty',
                                caption: 'BKK Class I Probolinggo field team at the PLTU Paiton coal-handling jetty.',
                            },
                            {
                                src: '/images/experience/bkk-pln-nusantara-power-paiton.jpg',
                                title: 'Port Quarantine Coordination — PLN Nusantara Power UP Paiton',
                                caption: 'BKK Class I Probolinggo team at PLN Nusantara Power Paiton Power Generation Unit after port inspection duties.',
                            },
                        ],
                    },
                    {
                        id: 'bkk-tpp',
                        tag: 'Food Hygiene & Sanitation',
                        title: 'Food Establishment (TPP) Sanitation Inspection & Cockroach Surveillance',
                        summary: 'Evaluating food handler hygiene and kitchen sanitation compliance alongside cockroach vector trapping at port food establishments.',
                        paragraphs: [
                            'Within the Probolinggo port jurisdiction, I conducted Food Establishment (TPP) sanitation inspections by interviewing food handlers and completing standardized hygiene assessment checklists.',
                            'Alongside evaluating kitchen conditions, clean water, and utensils, we carried out cockroach vector surveillance by placing traps at high-risk crevices around refrigerators and food prep counters.',
                        ],
                        takeaway: 'Routine TPP inspections and vector surveillance protect food safety for port workers and local communities.',
                        photos: [
                            {
                                src: '/images/experience/bkk-inspeksi-tpp-pangan.jpg',
                                title: 'Food Establishment (TPP) Sanitation Inspection — Probolinggo Port',
                                caption: 'Interviewing food handlers and inspecting food hygiene and sanitation compliance at a port-area TPP.',
                            },
                            {
                                src: '/images/experience/bkk-surveilans-kecoa-1.jpg',
                                title: 'Cockroach Trap Placement — TPP Cold Storage Area',
                                caption: 'Setting cockroach vector traps near refrigerator gaps and food storage zones.',
                            },
                            {
                                src: '/images/experience/bkk-surveilans-kecoa-2.jpg',
                                title: 'Cockroach Vector Surveillance — Kitchen & Prep Counter',
                                caption: 'Monitoring cockroach vector activity around kitchen preparation counters to prevent food cross-contamination.',
                            },
                        ],
                    },
                    {
                        id: 'bkk-rodent',
                        tag: 'Vector & Quarantine Surveillance',
                        title: 'Rodent Surveillance and Disease-Vector Control',
                        summary: 'Active field participation in deploying live traps and monitoring rodent populations around border health quarantine checkpoints.',
                        paragraphs: [
                            'During my internship at Balai Kekarantinaan Kesehatan Kelas I Probolinggo, I participated directly in rodent surveillance as part of infectious disease prevention and control.',
                            'This hands-on fieldwork introduced me to disease-carrying vector control practices using live traps and underscored the importance of monitoring rodent activity in port and border environments.',
                            'Rodent surveillance is a critical pillar of health quarantine because rodent presence correlates with vector-borne transmission risks, requiring proactive environmental risk monitoring.',
                        ],
                        takeaway: 'Identifying risks, monitoring vectors, and preventing outbreaks before disease spreads through environmental surveillance.',
                        photos: [
                            {
                                src: '/images/experience/bkk-surveilans-rodent-livetrap.jpg',
                                title: 'Rodent Surveillance (Live Trap) — BKK Class I Probolinggo',
                                caption: 'Field rodent surveillance and disease-carrying vector control using live traps with the Health Quarantine Office (BKK) Class I Probolinggo team.',
                            },
                        ],
                    },
                ],
            },
            {
                id: 'rsbdh',
                category: 'clinical',
                badge: 'Internship · Hospital Sanitation',
                role: 'Sanitarian Intern',
                org: 'RSUD Bhakti Dharma Husada Surabaya',
                period: 'June – July 2025',
                location: 'Surabaya, East Java',
                summary:
                    'Hospital sanitation inspections, indoor air quality monitoring, B3 & wastewater management, and Infection Prevention & Control (IPC).',
                context:
                    'Performed hands-on clinical sanitarian duties at a public hospital to maintain a safe and healthy environment for patients, healthcare workers, and the community — spanning B3 hazardous waste management, hospital sanitation inspections, wastewater, indoor air quality, and vector control.',
                responsibilities: [
                    'Conducted hospital sanitation inspections, lighting intensity measurements (lux meter), and indoor particulate & air quality monitoring.',
                    'Supported medical hazardous waste (B3) management and Wastewater Treatment Plant (WWTP/IPAL) monitoring, physical characteristic observation, and effluent water quality sampling.',
                    'Participated in hospital organic waste management and composting into organic fertilizer to advance sustainable waste-to-resource practices.',
                    'Executed vector control programs across hospital zones.',
                    'Participated in Infection Prevention and Control (IPC/PPI) and environmental risk management.',
                ],
                complianceFocus: 'Hospital Environmental Health Standards, B3 Waste & WWTP Management, Nosocomial IPC.',
                skills: ['Hospital Sanitation', 'B3 Waste Management', 'Wastewater Management', 'Organic Waste Composting', 'Lighting & Particulate Monitoring', 'IPC / PPI', 'Risk Management'],
                photos: [
                    {
                        src: '/images/experience/rsbdh-tps-limbah-b3.jpg',
                        title: 'Hazardous Waste (B3) Storage — RSUD Bhakti Dharma Husada Surabaya',
                        caption: 'Sanitarian internship documentation at the Temporary Hazardous Waste (TPS Limbah B3) facility of RSUD Bhakti Dharma Husada Surabaya — B3 waste management, hospital sanitation inspections, WWTP, indoor air quality, and vector control.',
                    },
                    {
                        src: '/images/experience/rsbdh-pengukuran-pencahayaan-luxmeter.jpg',
                        title: 'Lighting Intensity Measurement (Lux Meter) — RSUD Bhakti Dharma Husada',
                        caption: 'Measuring workplace lighting intensity with a lux meter at the Nurse Station of RSUD Bhakti Dharma Husada Surabaya to evaluate compliance with clinical task lighting standards.',
                    },
                    {
                        src: '/images/experience/rsbdh-pengukuran-partikulat-dapur.jpg',
                        title: 'Particulate & Indoor Air Quality Monitoring — Hospital Kitchen',
                        caption: 'Measuring particulates and monitoring indoor air quality in the nutrition/kitchen area of RSUD Bhakti Dharma Husada Surabaya as part of hospital environmental health inspections.',
                    },
                    {
                        src: '/images/experience/rsbdh-kompos-pencacahan-organik.jpg',
                        title: 'Organic Waste Shredding — Hospital Composting Program',
                        caption: 'Sorting and shredding vegetable and organic hospital waste as raw material for organic fertilizer composting at RSUD Bhakti Dharma Husada Surabaya.',
                    },
                    {
                        src: '/images/experience/rsbdh-kompos-drum-komposter.jpg',
                        title: 'Composter Drum Operation — RSUD Bhakti Dharma Husada',
                        caption: 'Operating and monitoring composter drums to convert organic waste into compost and reduce hospital waste volume sustainably.',
                    },
                    {
                        src: '/images/experience/rsbdh-kompos-fermentasi-organik.jpg',
                        title: 'Organic Waste Fermentation — Sustainable Composting',
                        caption: 'Monitoring organic matter fermentation into fertilizer/compost, applying waste reduction and reuse principles at RSUD Bhakti Dharma Husada Surabaya.',
                    },
                    {
                        src: '/images/experience/rsbdh-ipal-pengambilan-sampel.jpg',
                        title: 'Wastewater Sampling & Physical Inspection (IPAL) — RSUD BDH',
                        caption: 'Observing physical wastewater characteristics and collecting effluent water quality samples at the Wastewater Treatment Plant (IPAL) of RSUD Bhakti Dharma Husada Surabaya.',
                    },
                    {
                        src: '/images/experience/rsbdh-ipal-pemantauan-instalasi.jpg',
                        title: 'Wastewater Treatment Plant (IPAL) Monitoring — RSUD BDH',
                        caption: 'Inspecting biological treatment tank units and control basins at the hospital IPAL to minimize environmental pollution risks.',
                    },
                    {
                        src: '/images/experience/rsbdh-monitoring-pembimbing-akademik.jpg',
                        title: 'Academic Supervisor Site Visit & Monitoring — RSUD BDH',
                        caption: 'Site visit, progress evaluation, and internship monitoring with Poltekkes Kemenkes Surabaya academic supervisor (Mrs. Fitri) and the RSUD Bhakti Dharma Husada Surabaya sanitation team.',
                    },
                ],
                stories: [
                    {
                        id: 'rsbdh-b3',
                        tag: 'Hazardous Waste (B3)',
                        title: 'Hazardous Waste (B3) Management & Hospital Sanitation',
                        summary: 'Hands-on monitoring of the Temporary Hazardous Waste Storage (TPS Limbah B3), sanitation inspections, and hospital environmental safety.',
                        paragraphs: [
                            'During my clinical sanitarian internship at RSUD Bhakti Dharma Husada Surabaya, I engaged directly in hospital environmental health operations, particularly Hazardous and Toxic Waste (B3) management.',
                            'This covered proper waste segregation, temporary storage compliance at TPS Limbah B3, and routine environmental monitoring to maintain a safe healthcare setting for patients, staff, and visitors.',
                        ],
                        takeaway: 'Environmental health plays a vital role in keeping healthcare facilities safe, compliant, and healthy for everyone.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-tps-limbah-b3.jpg',
                                title: 'Hazardous Waste (B3) Storage — RSUD Bhakti Dharma Husada Surabaya',
                                caption: 'Sanitarian internship documentation at the Temporary Hazardous Waste (TPS Limbah B3) facility of RSUD Bhakti Dharma Husada Surabaya.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-lighting',
                        tag: 'Workplace Environment',
                        title: 'Lighting Intensity (Lux Meter) & Indoor Particulate Monitoring',
                        summary: 'Evaluating workplace lighting compliance with a lux meter and monitoring indoor particulates across clinical and kitchen zones.',
                        paragraphs: [
                            'One of the key field practices was measuring lighting intensity and indoor particulates across hospital zones to evaluate whether workplace illumination matched clinical and operational task requirements.',
                            'Using a calibrated lux meter, measurements were taken at designated points such as the Nurse Station, paired with indoor air quality and particulate checks in the hospital nutrition/kitchen facility.',
                        ],
                        takeaway: 'Adequate lighting and clean indoor air directly support healthcare worker comfort, safety, and productivity.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-pengukuran-pencahayaan-luxmeter.jpg',
                                title: 'Lighting Intensity Measurement (Lux Meter) — RSUD Bhakti Dharma Husada',
                                caption: 'Measuring workplace lighting intensity with a lux meter at the Nurse Station of RSUD Bhakti Dharma Husada Surabaya.',
                            },
                            {
                                src: '/images/experience/rsbdh-pengukuran-partikulat-dapur.jpg',
                                title: 'Particulate & Indoor Air Quality Monitoring — Hospital Kitchen',
                                caption: 'Measuring particulates and monitoring indoor air quality in the nutrition/kitchen area of RSUD Bhakti Dharma Husada Surabaya.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-compost',
                        tag: 'Sustainability & 3R',
                        title: 'Converting Organic Hospital Waste into Compost Fertilizer',
                        summary: 'Processing vegetable and organic hospital waste through shredding, composter drums, and fermentation into reusable compost.',
                        paragraphs: [
                            'I also participated in organic waste management through composting, handling and shredding leftover vegetable and organic materials as feedstock for compost production.',
                            'By operating composter drums and monitoring organic fermentation, we applied waste reduction and reuse principles to advance sustainable environmental management inside the hospital.',
                        ],
                        takeaway: 'From waste to value: optimizing resources and embedding sustainability into healthcare facility operations.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-kompos-pencacahan-organik.jpg',
                                title: 'Organic Waste Shredding — Hospital Composting Program',
                                caption: 'Sorting and shredding vegetable and organic hospital waste as raw material for organic fertilizer composting.',
                            },
                            {
                                src: '/images/experience/rsbdh-kompos-drum-komposter.jpg',
                                title: 'Composter Drum Operation — RSUD Bhakti Dharma Husada',
                                caption: 'Operating and monitoring composter drums to convert organic waste into compost sustainably.',
                            },
                            {
                                src: '/images/experience/rsbdh-kompos-fermentasi-organik.jpg',
                                title: 'Organic Waste Fermentation — Sustainable Composting',
                                caption: 'Monitoring organic matter fermentation into fertilizer/compost at RSUD Bhakti Dharma Husada Surabaya.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-ipal',
                        tag: 'Wastewater Treatment',
                        title: 'Wastewater Treatment Plant (IPAL) Monitoring',
                        summary: 'Inspecting IPAL treatment units, observing physical effluent characteristics, and collecting wastewater quality samples.',
                        paragraphs: [
                            'Another core practice involved observing and monitoring the hospital Wastewater Treatment Plant (IPAL) responsible for treating wastewater from healthcare activities.',
                            'Through this activity, I learned the importance of routine unit inspection, physical wastewater observation, and effluent sampling prior to environmental discharge.',
                        ],
                        takeaway: 'Effective wastewater management requires continuous monitoring, precision, and strict regulatory compliance.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-ipal-pengambilan-sampel.jpg',
                                title: 'Wastewater Sampling & Physical Inspection (IPAL) — RSUD BDH',
                                caption: 'Observing physical wastewater characteristics and collecting effluent water quality samples at the RSUD Bhakti Dharma Husada Surabaya IPAL.',
                            },
                            {
                                src: '/images/experience/rsbdh-ipal-pemantauan-instalasi.jpg',
                                title: 'Wastewater Treatment Plant (IPAL) Monitoring — RSUD BDH',
                                caption: 'Inspecting biological treatment tank units and control basins at the hospital IPAL.',
                            },
                        ],
                    },
                    {
                        id: 'rsbdh-monitoring',
                        tag: 'Academic Supervision',
                        title: 'Academic Supervisor Site Visit & Progress Evaluation',
                        summary: 'Progress review and field evaluation with Poltekkes Kemenkes Surabaya supervisor (Mrs. Fitri) and hospital sanitation mentors.',
                        paragraphs: [
                            'A memorable milestone was the site visit and monitoring session with our Poltekkes Kemenkes Surabaya academic supervisor, Mrs. Fitri, to discuss internship progress and evaluate field practices.',
                            'The mentoring session strengthened our ability to connect Environmental Health theory with real-world clinical sanitation workflows and professional workplace communication.',
                        ],
                        takeaway: 'Internships bridge academic theory with field execution and cultivate professional communication.',
                        photos: [
                            {
                                src: '/images/experience/rsbdh-monitoring-pembimbing-akademik.jpg',
                                title: 'Academic Supervisor Site Visit & Monitoring — RSUD BDH',
                                caption: 'Site visit, progress evaluation, and internship monitoring with Poltekkes Kemenkes Surabaya academic supervisor (Mrs. Fitri).',
                            },
                        ],
                    },
                ],
            },
            {
                id: 'benowo',
                category: 'community',
                badge: 'Internship · Community Health',
                role: 'Sanitarian Intern',
                org: 'Puskesmas Benowo',
                period: 'May – July 2025',
                location: 'Surabaya, East Java',
                summary:
                    'Residential sanitation assessments, community-based vector control, environmental epidemiology, and public health education.',
                context:
                    'Delivered promotive and preventive environmental health programs at the primary healthcare level.',
                responsibilities: [
                    'Conducted residential environmental sanitation assessments.',
                    'Performed fly density measurements using a fly grill and environmental health inspections (IKL) at local traditional markets.',
                    'Supported community-based disease vector control initiatives.',
                    'Executed environmental epidemiology field activities.',
                    'Delivered environmental health education to local communities.',
                ],
                complianceFocus: 'Community-Led Total Sanitation (STBM), Vector Control, Environmental Health Promotion.',
                skills: ['Environmental Sanitation', 'Fly Grill & Market Sanitation', 'Environmental Epidemiology', 'Vector Control', 'Public Education'],
                photos: [
                    {
                        src: '/images/experience/benowo-pengukuran-kepadatan-lalat-flygrill.jpg',
                        title: 'Fly Density Measurement (Fly Grill) & Market Inspection — Puskesmas Benowo',
                        caption: 'Measuring fly density index using a fly grill and inspecting environmental sanitation at a traditional market in the Puskesmas Benowo service area.',
                    },
                    {
                        src: '/images/experience/benowo-edukasi-wawancara-warga.jpg',
                        title: 'Residential Sanitation Interview & Community Education — Benowo',
                        caption: 'Conducting household sanitation assessments and delivering environmental health education to residents and community health cadres in Benowo.',
                    },
                ],
                stories: [
                    {
                        id: 'benowo-flygrill',
                        tag: 'Vector Control & Market IKL',
                        title: 'Fly Density Measurement (Fly Grill) & Market Sanitation Inspection',
                        summary: 'Measuring fly vector density with a fly grill and conducting environmental health inspections at traditional markets.',
                        paragraphs: [
                            'During my community sanitarian internship at Puskesmas Benowo, West Surabaya, I participated in environmental health inspections (IKL) of public facilities, including local traditional markets.',
                            'A key field practice was measuring fly vector density using a fly grill around fresh produce and food stalls to evaluate sanitation hygiene and vector-borne disease risks.',
                        ],
                        takeaway: 'Routine fly density monitoring helps prevent vector-borne disease transmission in shared public food markets.',
                        photos: [
                            {
                                src: '/images/experience/benowo-pengukuran-kepadatan-lalat-flygrill.jpg',
                                title: 'Fly Density Measurement (Fly Grill) & Market Inspection — Puskesmas Benowo',
                                caption: 'Measuring fly density index using a fly grill and inspecting environmental sanitation at a traditional market in Benowo.',
                            },
                        ],
                    },
                    {
                        id: 'benowo-edukasi',
                        tag: 'Residential Sanitation & Education',
                        title: 'Household Sanitation Assessment & Community Health Education',
                        summary: 'Structured household sanitation interviews and community health outreach with residents and local cadres in Benowo.',
                        paragraphs: [
                            'Beyond public facility inspections, I conducted residential environmental sanitation assessments through structured household interviews and field observations.',
                            'These visits were paired with community health education on Community-Led Total Sanitation (STBM), household waste practices, and environmental disease prevention.',
                        ],
                        takeaway: 'Direct community outreach empowers residents to sustain clean and healthy neighborhood environments.',
                        photos: [
                            {
                                src: '/images/experience/benowo-edukasi-wawancara-warga.jpg',
                                title: 'Residential Sanitation Interview & Community Education — Benowo',
                                caption: 'Conducting household sanitation assessments and delivering environmental health education to residents and cadres in Benowo.',
                            },
                        ],
                    },
                ],
            },
        ],
        researchSection: {
            eyebrow: 'FEATURED RESEARCH PROJECT · THESIS GRADE A',
            title: 'Spatial Mapping and Characterization of Soil Microplastics Based on Land Use Types in Pakal District',
            subtitle:
                'Quantitative and spatial environmental research mapping the distribution, abundance, and polymer characteristics of soil microplastics across land-use types in Pakal District, Surabaya.',
            steps: [
                { num: '01', title: 'Land-Use Based Sampling', desc: 'Stratified soil sampling across distinct land-use zones in Pakal District.' },
                { num: '02', title: 'Microplastic Extraction', desc: 'Laboratory soil preparation, density separation, and morphological particle identification.' },
                { num: '03', title: 'FTIR Polymer Characterization', desc: 'Polymer type identification using Fourier-Transform Infrared (FTIR) spectroscopy.' },
                { num: '04', title: 'GIS Mapping & Statistics', desc: 'Spatial visualization in QGIS & ArcGIS Pro paired with statistical analysis in RStudio.' },
            ],
            tools: ['QGIS', 'ArcGIS Pro', 'RStudio', 'FTIR Spectroscopy', 'Microplastic Analysis', 'Statistical Data Analysis'],
        },
        educationSection: {
            eyebrow: 'ACADEMIC BACKGROUND',
            title: 'Education & Key Coursework',
            degree: 'Bachelor of Applied Science (S.Tr.Kes) — Environmental Sanitation',
            school: 'Politeknik Kesehatan Kementerian Kesehatan Surabaya',
            period: '2022 – 2026 · Graduated September 14, 2026',
            gpa: 'GPA 3.59 / 4.00 · Cum Laude (Dengan Pujian) · 144 Credits',
            coursesTitle: 'Relevant HSE, Quality & Environmental Courses (Grade A)',
            courses: [
                'Industrial Sanitation & SMK3',
                'Occupational Safety & Health (K3)',
                'Quality Control Management',
                'Environmental Risk Management',
                'Environmental Investigation',
                'Hospital Sanitation',
                'Air Sanitation (A & B)',
                'Field Work Practice (PKL)',
                'Undergraduate Thesis (Microplastics & GIS)',
            ],
            langTitle: 'Languages & Interpersonal Skills',
            languages: [
                { name: 'Indonesian', level: 'Native' },
                { name: 'English', level: 'EPT / TOEFL Prediction 540' },
            ],
            softSkills: ['Leadership', 'Communication', 'Public Speaking', 'Problem Solving', 'Critical Thinking', 'Teamwork', 'Time Management', 'Adaptability', 'Attention to Detail'],
            galleryTitle: 'Graduation Moments — Class of 2026',
            gallerySubtitle: 'Click any photo to open Quick Look.',
            gallery: [
                { src: '/images/grad-portrait.jpg', title: 'Aprilia Dwi Nadiana, S.Tr.Kes', caption: 'Bachelor of Environmental Health Graduation · Poltekkes Kemenkes Surabaya 2026' },
                { src: '/images/grad-banner.jpg', title: 'Bachelor of Environmental Health', caption: 'Official graduation sash · Cum Laude (GPA 3.59 / 4.00)' },
                { src: '/images/grad-toga.jpg', title: 'Graduation Gown Portrait', caption: 'Official Class of 2026 graduation portrait' },
                { src: '/images/grad-candid.jpg', title: 'Graduation Celebration', caption: 'Poltekkes Kemenkes Surabaya' },
            ],
            credentialsTitle: 'Certifications & Official Credentials',
            credentials: [
                {
                    id: 'serkom',
                    badge: 'KKNI Level 6 · BSrE-BSSN',
                    title: 'Competency Certificate — Environmental Sanitation (Level 6)',
                    issuer: 'Indonesian College of Environmental Health & Poltekkes Kemenkes Surabaya',
                    date: '07 Sep 2026',
                    detail: 'Competency Exam Passed · No. 002265/K065/B05/07/09/2026',
                    pdfUrl: undefined,
                    imageSrc: '/images/certs/serkom-tsl-level6.jpg',
                    actionLabel: 'View Certificate',
                },
                {
                    id: 'ept',
                    badge: 'Score 540',
                    title: 'English Proficiency Test (TOEFL ITP Prediction)',
                    issuer: 'Poltekkes Kemenkes Surabaya',
                    date: '22 Apr 2026',
                    detail: 'Listening 49 · Structure 59 · Reading 54 (Valid 2 years)',
                    imageSrc: '/images/certs/ept-toefl-540.jpg',
                    actionLabel: 'View Certificate',
                },
                {
                    id: 'ijazah',
                    badge: 'Applied Bachelor',
                    title: 'Degree Certificate — Applied Bachelor of Health (S.Tr.Kes)',
                    issuer: 'Poltekkes Kemenkes Surabaya',
                    date: '24 Sep 2026',
                    detail: 'Environmental Sanitation Program · Graduated 14 Sep 2026',
                    imageSrc: '/images/certs/ijazah-strkes.jpg',
                    actionLabel: 'View Degree',
                },
                {
                    id: 'webinar-risiko-lingkungan-2025',
                    badge: 'Webinar · 4 Hours',
                    title: 'Sustainable Workplace Environmental Quality Risk Management System',
                    issuer: 'UPK SDM Kesehatan Surabaya & Poltekkes Kemenkes Surabaya',
                    date: '28 May 2025',
                    detail: 'Participant Batch 1 (27–28 May 2025) · No. DP.04.04/F.XVI.1/4474/2025',
                    imageSrc: '/images/certs/webinar-manajemen-risiko-lingkungan-kerja-2025.jpg',
                    actionLabel: 'View Certificate',
                },
            ],
        },
        leadershipSection: {
            eyebrow: 'LEADERSHIP & AWARDS',
            title: 'Organizations, Honors & Campus Impact',
            items: [
                {
                    year: '2023 – 2025',
                    title: '1st Place & Chair — Environmental Health Ambassador',
                    org: 'Poltekkes Kemenkes Surabaya',
                    desc: 'Led organizational planning, environmental health promotion campaigns, and external partnerships with faculty and stakeholders.',
                    highlight: true,
                },
                {
                    year: '2023 – 2024',
                    title: 'Favorite Winner & Treasurer — Putra Putri Poltekkes',
                    org: 'Poltekkes Kemenkes Surabaya',
                    desc: 'Represented the institution in public engagements and managed organizational budgets and financial accountability reports.',
                },
                {
                    year: '2022 – 2023',
                    title: 'Chair — Women’s Volleyball Organization',
                    org: 'Student Activity Unit',
                    desc: 'Led team members, coordinated annual sports events, and structured team development programs.',
                },
                {
                    year: '2023 – 2024',
                    title: 'Treasurer — Campus Class Meeting Committee',
                    org: 'Poltekkes Student Affairs',
                    desc: 'Managed committee budgets and prepared transparent financial accountability reports.',
                },
            ],
        },
        contactSection: {
            eyebrow: 'LET’S CONNECT',
            title: 'Ready to Contribute to Your HSE & Quality Assurance Team',
            desc: 'Open to full-time opportunities, HSE/SMK3 compliance projects, and collaborations in Quality Assurance and Environmental Health.',
            emailLabel: 'Professional Email',
            copyBtn: 'Copy Email',
            copied: 'Email copied!',
            waLabel: 'WhatsApp',
            waBtn: 'Chat on WhatsApp',
            liLabel: 'LinkedIn',
            liBtn: 'Visit LinkedIn Profile',
            locLabel: 'Location',
            footerNote: 'Professional HSE (K3) & Quality Assurance Portfolio.',
        },
    },
};
