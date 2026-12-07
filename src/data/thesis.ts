import type { Lang } from './portfolio';

export interface ThesisKpi {
    value: string;
    label: string;
    sub: string;
}

export interface ThesisMethodStep {
    num: string;
    title: string;
    desc: string;
}

export interface AbundanceRow {
    landUse: string;
    n: number;
    mean: number;
    sd: number;
    min: number;
    max: number;
    total: number;
}

export interface StatPairRow {
    pair: string;
    adjP: string;
    significant: boolean;
}

export interface CharItem {
    label: string;
    count: number;
    percent: number;
    unit?: string;
}

export interface ThesisFigure {
    src: string;
    title: string;
    caption: string;
}

export interface ThesisContent {
    backLabel: string;
    nav: {
        overview: string;
        results: string;
        maps: string;
        lab: string;
        summary: string;
    };
    eyebrow: string;
    title: string;
    meta: {
        author: string;
        institution: string;
        period: string;
        advisors: string;
        lab: string;
        ethics: string;
    };
    kpis: ThesisKpi[];
    overviewTitle: string;
    overviewParagraphs: string[];
    methodTitle: string;
    methodDesc: string;
    methods: ThesisMethodStep[];
    resultsTitle: string;
    resultsDesc: string;
    abundanceTitle: string;
    abundanceUnit: string;
    abundanceHeaders: {
        landUse: string;
        n: string;
        mean: string;
        sd: string;
        range: string;
        total: string;
    };
    abundanceRows: AbundanceRow[];
    statsTitle: string;
    kruskalSummary: string;
    pairwiseNote: string;
    pairwiseRows: StatPairRow[];
    charTitle: string;
    charGroups: {
        title: string;
        subtitle: string;
        items: CharItem[];
    }[];
    mapsTitle: string;
    mapsDesc: string;
    maps: ThesisFigure[];
    labTitle: string;
    labDesc: string;
    microTitle: string;
    microPhotos: ThesisFigure[];
    fieldTitle: string;
    fieldPhotos: ThesisFigure[];
    summaryTitle: string;
    conclusionsTitle: string;
    conclusions: string[];
    recommendationsTitle: string;
    recommendations: string[];
    backCta: string;
}

export const thesisData: Record<Lang, ThesisContent> = {
    id: {
        backLabel: 'Portofolio',
        nav: {
            overview: 'Ringkasan',
            results: 'Hasil',
            maps: 'Peta',
            lab: 'Dokumentasi',
            summary: 'Kesimpulan',
        },
        eyebrow: 'Skripsi Sarjana Terapan · Sanitasi Lingkungan · 2026',
        title: 'Pemetaan Spasial dan Karakterisasi Mikroplastik pada Tanah Berdasarkan Jenis Penggunaan Lahan di Kecamatan Pakal Kota Surabaya',
        meta: {
            author: 'Aprilia Dwi Nadiana, S.Tr.Kes (NIM P27833322004)',
            institution: 'Poltekkes Kemenkes Surabaya',
            period: 'Nov 2025 – Jun 2026',
            advisors: 'Demes Nurmayanti, ST., M.Kes · Marlik, S.Si., M.Si',
            lab: 'Laboratorium Pengujian ECOTON (Gresik)',
            ethics: 'KEPK No.EA/4320/KEPK-Poltekkes_Sby/V/2026',
        },
        kpis: [
            { value: '24', label: 'Titik Sampel', sub: '4 lahan × 6 replikasi' },
            { value: '237', label: 'Partikel Terdeteksi', sub: '2.370 partikel/kg total' },
            { value: '135,0', label: 'Rerata Tertinggi', sub: 'Tepi Jalan (partikel/kg)' },
            { value: 'p = 0,012', label: 'Uji Kruskal–Wallis', sub: 'Perbedaan signifikan' },
        ],
        overviewTitle: 'Garis Besar Penelitian',
        overviewParagraphs: [
            'Penelitian observasional analitik dengan desain cross-sectional ini menganalisis kelimpahan, karakteristik fisik-kimia, serta sebaran spasial mikroplastik pada tanah permukaan (kedalaman 0–5 cm) di Kecamatan Pakal, Surabaya Barat. Empat tipe penggunaan lahan yang mewakili gradien aktivitas antropogenik diuji secara komposit: Tepi Jalan (1–3 m dari jalan arteri), Tempat Pembuangan Sementara/TPS (radius 0–50 m), Pemukiman padat penduduk, dan Hutan Kota (0–10 m dari jalur setapak).',
            'Sebanyak 237 partikel mikroplastik berhasil diidentifikasi dari 24 titik sampel dengan total kelimpahan 2.370 partikel/kg tanah kering. Uji Kruskal–Wallis menunjukkan perbedaan kelimpahan yang bermakna antar penggunaan lahan (H = 10,862; p = 0,012), dengan perbedaan signifikan secara spesifik antara Hutan Kota (51,67 partikel/kg) dan Tepi Jalan (135,00 partikel/kg; Adj. p = 0,013).',
        ],
        methodTitle: 'Alur Metodologi',
        methodDesc: 'Protokol pengambilan sampel lapangan, preparasi laboratorium, karakterisasi polimer, hingga pemodelan spasial.',
        methods: [
            {
                num: '01',
                title: 'Sampling Komposit',
                desc: 'Tanah permukaan 0–5 cm pada 24 titik (4 guna lahan × 6 replikasi) menggunakan sekop stainless steel.',
            },
            {
                num: '02',
                title: 'Preparasi & Densitas',
                desc: 'Pengeringan oven 60°C (48 jam), pengayakan 5 mm, dan pemisahan densitas NaCl 1,2 g/mL (3×).',
            },
            {
                num: '03',
                title: 'Destruksi Organik',
                desc: 'FeSO₄·7H₂O 0,05 M + H₂O₂ 30% pada suhu 70°C selama 7 hari, dilanjutkan filtrasi vakum 0,45 µm.',
            },
            {
                num: '04',
                title: 'Mikroskop & FTIR',
                desc: 'Identifikasi bentuk, warna, ukuran via stereomikroskop Olympus (20–800×) & polimer via FTIR Thermo.',
            },
            {
                num: '05',
                title: 'GIS & Uji Statistik',
                desc: 'Pemetaan distribusi spasial di ArcGIS/QGIS serta uji Kruskal–Wallis & Pairwise Bonferroni.',
            },
        ],
        resultsTitle: 'Hasil Kuantitatif & Karakterisasi',
        resultsDesc: 'Perbandingan kelimpahan antar penggunaan lahan (Tabel 5.1), uji beda statistik (Tabel 5.2), dan profil fisik-kimia partikel.',
        abundanceTitle: 'Kelimpahan Mikroplastik per Penggunaan Lahan',
        abundanceUnit: 'partikel/kg',
        abundanceHeaders: {
            landUse: 'Penggunaan Lahan',
            n: 'n',
            mean: 'Rerata',
            sd: 'SD',
            range: 'Min – Maks',
            total: 'Total',
        },
        abundanceRows: [
            { landUse: 'Tepi Jalan', n: 6, mean: 135.0, sd: 11.18, min: 130, max: 160, total: 810 },
            { landUse: 'TPS', n: 6, mean: 126.67, sd: 67.49, min: 40, max: 240, total: 760 },
            { landUse: 'Pemukiman', n: 6, mean: 81.67, sd: 30.23, min: 40, max: 130, total: 490 },
            { landUse: 'Hutan Kota', n: 6, mean: 51.67, sd: 18.63, min: 30, max: 90, total: 310 },
        ],
        statsTitle: 'Uji Statistik Non-Parametrik (Kruskal–Wallis)',
        kruskalSummary: 'H = 10,862 · df = 3 · p = 0,012 (Signifikan, p < 0,05)',
        pairwiseNote: 'Uji lanjut Pairwise Comparisons (koreksi Bonferroni) menunjukkan perbedaan signifikan pada pasangan Hutan Kota vs Tepi Jalan:',
        pairwiseRows: [
            { pair: 'Hutan Kota – Tepi Jalan', adjP: '0,013', significant: true },
            { pair: 'Hutan Kota – TPS', adjP: '0,118', significant: false },
            { pair: 'Pemukiman – Tepi Jalan', adjP: '0,329', significant: false },
            { pair: 'Pasangan lainnya', adjP: '1,000', significant: false },
        ],
        charTitle: 'Profil Karakteristik Mikroplastik',
        charGroups: [
            {
                title: 'Bentuk Partikel',
                subtitle: 'n = 237 partikel',
                items: [
                    { label: 'Fiber', count: 132, percent: 55.7 },
                    { label: 'Fragmen', count: 79, percent: 33.3 },
                    { label: 'Film', count: 26, percent: 11.0 },
                ],
            },
            {
                title: 'Jenis Polimer (FTIR)',
                subtitle: 'n = 24 sampel representatif',
                items: [
                    { label: 'PTFE / Fiberglass', count: 9, percent: 37.5 },
                    { label: 'Rubber', count: 7, percent: 29.2 },
                    { label: 'PE (Polyethylene)', count: 4, percent: 16.7 },
                    { label: 'PET', count: 2, percent: 8.3 },
                    { label: 'PP & PPS', count: 2, percent: 8.3 },
                ],
            },
            {
                title: 'Dominasi Warna',
                subtitle: 'n = 237 partikel',
                items: [
                    { label: 'Hitam', count: 65, percent: 27.4 },
                    { label: 'Biru', count: 58, percent: 24.5 },
                    { label: 'Merah', count: 45, percent: 19.0 },
                    { label: 'Ungu', count: 27, percent: 11.4 },
                    { label: 'Transparan', count: 17, percent: 7.2 },
                    { label: 'Lainnya (Coklat/Oranye/Hijau)', count: 25, percent: 10.5 },
                ],
            },
            {
                title: 'Dominasi Ukuran Kecil (3–594 µm)',
                subtitle: 'Rentang total 3,2 – 3.549,4 µm',
                items: [
                    { label: 'Tepi Jalan', count: 61, percent: 75.3, unit: '%' },
                    { label: 'Pemukiman', count: 36, percent: 73.5, unit: '%' },
                    { label: 'TPS', count: 41, percent: 54.0, unit: '%' },
                    { label: 'Hutan Kota', count: 15, percent: 48.0, unit: '%' },
                ],
            },
        ],
        mapsTitle: 'Peta Distribusi Spasial (ArcGIS)',
        mapsDesc: 'Klik peta untuk memperbesar dan melihat detail sebaran geografis di Kecamatan Pakal.',
        maps: [
            {
                src: '/images/thesis/map-abundance.jpg',
                title: 'Peta Distribusi Kelimpahan Mikroplastik',
                caption: 'Gambar 5.6 · Tepi Jalan (135,00 partikel/kg) dan TPS (126,67 partikel/kg) menempati zona merah tertinggi.',
            },
            {
                src: '/images/thesis/map-pakal-geographic.jpg',
                title: 'Peta Geografis Kecamatan Pakal',
                caption: 'Gambar 5.1 · Batas wilayah studi, jaringan jalan arteri, pemukiman, hutan kota, dan titik TPS.',
            },
            {
                src: '/images/thesis/map-size.jpg',
                title: 'Peta Distribusi Ukuran Mikroplastik',
                caption: 'Gambar 5.7 · Dominasi fraksi halus 3–594 µm pada zona lalu lintas padat dan pemukiman.',
            },
            {
                src: '/images/thesis/map-shape.jpg',
                title: 'Peta Distribusi Bentuk Mikroplastik',
                caption: 'Gambar 5.8 · Sebaran partikel Fiber, Fragmen, dan Film di empat tipe penggunaan lahan.',
            },
            {
                src: '/images/thesis/map-polymer.jpg',
                title: 'Peta Distribusi Jenis Polimer (FTIR)',
                caption: 'Gambar 5.9 · Sebaran PTFE/Fiberglass, Rubber, PE, PET, PP, dan PPS hasil uji spektroskopi.',
            },
            {
                src: '/images/thesis/map-color.jpg',
                title: 'Peta Distribusi Warna Mikroplastik',
                caption: 'Gambar 5.10 · Dominasi partikel berwarna hitam dan biru pada tanah permukaan.',
            },
        ],
        labTitle: 'Dokumentasi Mikroskop & Lapangan',
        labDesc: 'Verifikasi visual partikel menggunakan stereomikroskop Olympus (Lampiran 6) serta pengambilan sampel komposit di lapangan (Lampiran 7).',
        microTitle: 'Pengamatan Stereomikroskop',
        microPhotos: [
            { src: '/images/thesis/micro-3.jpg', title: 'Fiber Hitam (624,0 µm)', caption: 'Partikel fiber memanjang dengan pengukuran mikrometer terkalibrasi.' },
            { src: '/images/thesis/micro-5.jpg', title: 'Fiber Merah (2.915,2 µm)', caption: 'Serat sintetis panjang yang umum berasal dari tekstil dan limbah domestik.' },
            { src: '/images/thesis/micro-6.jpg', title: 'Fragmen Hitam (110,8 µm)', caption: 'Fragmen kaku berukuran halus, identik dengan abrasi ban atau plastik keras.' },
            { src: '/images/thesis/micro-4.jpg', title: 'Film Biru (383,1 µm)', caption: 'Lembaran tipis film plastik yang terdegradasi dari kemasan fleksibel.' },
            { src: '/images/thesis/micro-1.jpg', title: 'Fiber Biru', caption: 'Identifikasi visual fiber berwarna gelap pada filter membran 0,45 µm.' },
            { src: '/images/thesis/micro-2.jpg', title: 'Fragmen Merah', caption: 'Partikel fragmen tak beraturan hasil fragmentasi sekunder di tanah.' },
        ],
        fieldTitle: 'Pengambilan Sampel Tanah Lapangan',
        fieldPhotos: [
            { src: '/images/thesis/field-1.jpg', title: 'Pengambilan Tanah 0–5 cm', caption: 'Sampling tanah permukaan menggunakan sekop/ring stainless steel.' },
            { src: '/images/thesis/field-2.jpg', title: 'Komposit Titik Lokasi', caption: 'Pengumpulan sampel komposit bebas kontaminasi plastik.' },
            { src: '/images/thesis/field-3.jpg', title: 'Pelabelan Wadah Kaca', caption: 'Pemberian kode sampel (HK/Hutan Kota) pada botol kaca bertutup rapat.' },
            { src: '/images/thesis/field-4.jpg', title: 'Pencatatan Waktu Sampling', caption: 'Dokumentasi waktu pengambilan sampel untuk ketertelusuran rantai bukti.' },
        ],
        summaryTitle: 'Kesimpulan & Rekomendasi',
        conclusionsTitle: 'Temuan Utama',
        conclusions: [
            'Kelimpahan mikroplastik tertinggi ditemukan pada tanah Tepi Jalan (135,00 partikel/kg) dan TPS (126,67 partikel/kg), sedangkan terendah di Hutan Kota (51,67 partikel/kg).',
            'Terdapat perbedaan kelimpahan yang signifikan antar penggunaan lahan (Kruskal–Wallis p = 0,012), khususnya antara Hutan Kota dan Tepi Jalan (Adj. p = 0,013).',
            'Karakteristik partikel didominasi ukuran 3–594 µm (64,6%), bentuk Fiber (55,7%), warna Hitam (27,4%) & Biru (24,5%), serta polimer PTFE/Fiberglass (37,5%) dan Rubber (29,2%).',
        ],
        recommendationsTitle: 'Rekomendasi Pengendalian',
        recommendations: [
            'Pengelolaan sampah plastik di sekitar TPS dan zona komersial/jalan arteri untuk menekan fragmentasi sekunder ke tanah.',
            'Penguatan vegetasi penyangga (green belt) di tepi jalan raya sebagai perangkap partikel debu jalan dan serpihan ban (rubber).',
            'Pemantauan berkala kualitas tanah perkotaan berbasis GIS sebagai dasar kebijakan sanitasi lingkungan daerah.',
        ],
        backCta: 'Kembali ke Portofolio Utama',
    },
    en: {
        backLabel: 'Portfolio',
        nav: {
            overview: 'Overview',
            results: 'Results',
            maps: 'Maps',
            lab: 'Lab',
            summary: 'Summary',
        },
        eyebrow: 'Undergraduate Thesis · Environmental Sanitation · 2026',
        title: 'Spatial Mapping and Characterization of Microplastics in Soil Based on Land Use Type in Pakal District, Surabaya City',
        meta: {
            author: 'Aprilia Dwi Nadiana, S.Tr.Kes (NIM P27833322004)',
            institution: 'Poltekkes Kemenkes Surabaya',
            period: 'Nov 2025 – Jun 2026',
            advisors: 'Demes Nurmayanti, ST., M.Kes · Marlik, S.Si., M.Si',
            lab: 'ECOTON Testing Laboratory (Gresik)',
            ethics: 'KEPK No.EA/4320/KEPK-Poltekkes_Sby/V/2026',
        },
        kpis: [
            { value: '24', label: 'Sampling Points', sub: '4 land uses × 6 replicates' },
            { value: '237', label: 'Particles Detected', sub: '2,370 particles/kg total' },
            { value: '135.0', label: 'Highest Mean', sub: 'Roadside (particles/kg)' },
            { value: 'p = 0.012', label: 'Kruskal–Wallis', sub: 'Statistically significant' },
        ],
        overviewTitle: 'Research Outline',
        overviewParagraphs: [
            'This observational analytic cross-sectional study investigates the abundance, physicochemical characteristics, and spatial distribution of microplastics in surface soil (0–5 cm depth) across Pakal District, West Surabaya. Four land-use types representing an anthropogenic gradient were sampled: Roadside (1–3 m from arterial roads), Waste Transfer Sites / TPS (0–50 m radius), dense Residential areas, and Urban Forest (0–10 m from footpaths).',
            'A total of 237 microplastic particles were identified across 24 composite points (2,370 particles/kg dry soil total). The Kruskal–Wallis test confirmed significant differences across land uses (H = 10.862, p = 0.012), driven specifically by the contrast between Urban Forest (51.67 particles/kg) and Roadside soil (135.00 particles/kg; Adj. p = 0.013).',
        ],
        methodTitle: 'Methodology Pipeline',
        methodDesc: 'End-to-end protocol from field composite sampling and wet-peroxide digestion to FTIR spectroscopy and GIS mapping.',
        methods: [
            {
                num: '01',
                title: 'Composite Sampling',
                desc: '0–5 cm topsoil across 24 points (4 land uses × 6 replicates) using stainless-steel tools.',
            },
            {
                num: '02',
                title: 'Density Separation',
                desc: 'Oven-dried at 60°C (48h), 5 mm sieving, and 3× flotation in NaCl (1.2 g/mL).',
            },
            {
                num: '03',
                title: 'Organic Digestion',
                desc: 'FeSO₄·7H₂O 0.05 M + 30% H₂O₂ at 70°C for 7 days, followed by 0.45 µm vacuum filtration.',
            },
            {
                num: '04',
                title: 'Microscopy & FTIR',
                desc: 'Morphology & size via Olympus stereomicroscope (20–800×) and polymer ID via Thermo FTIR.',
            },
            {
                num: '05',
                title: 'GIS & Statistics',
                desc: 'Spatial distribution mapping in ArcGIS/QGIS with Kruskal–Wallis & Bonferroni post-hoc tests.',
            },
        ],
        resultsTitle: 'Quantitative Results & Characterization',
        resultsDesc: 'Land-use abundance comparison (Table 5.1), non-parametric significance testing (Table 5.2), and particle profile.',
        abundanceTitle: 'Microplastic Abundance by Land Use',
        abundanceUnit: 'particles/kg',
        abundanceHeaders: {
            landUse: 'Land Use',
            n: 'n',
            mean: 'Mean',
            sd: 'SD',
            range: 'Min – Max',
            total: 'Total',
        },
        abundanceRows: [
            { landUse: 'Roadside', n: 6, mean: 135.0, sd: 11.18, min: 130, max: 160, total: 810 },
            { landUse: 'Waste Site (TPS)', n: 6, mean: 126.67, sd: 67.49, min: 40, max: 240, total: 760 },
            { landUse: 'Residential', n: 6, mean: 81.67, sd: 30.23, min: 40, max: 130, total: 490 },
            { landUse: 'Urban Forest', n: 6, mean: 51.67, sd: 18.63, min: 30, max: 90, total: 310 },
        ],
        statsTitle: 'Non-Parametric Test (Kruskal–Wallis)',
        kruskalSummary: 'H = 10.862 · df = 3 · p = 0.012 (Significant, p < 0.05)',
        pairwiseNote: 'Bonferroni-adjusted pairwise comparisons show a statistically significant difference between Urban Forest and Roadside:',
        pairwiseRows: [
            { pair: 'Urban Forest – Roadside', adjP: '0.013', significant: true },
            { pair: 'Urban Forest – TPS', adjP: '0.118', significant: false },
            { pair: 'Residential – Roadside', adjP: '0.329', significant: false },
            { pair: 'Other pairs', adjP: '1.000', significant: false },
        ],
        charTitle: 'Microplastic Characterization Profile',
        charGroups: [
            {
                title: 'Particle Shape',
                subtitle: 'n = 237 particles',
                items: [
                    { label: 'Fiber', count: 132, percent: 55.7 },
                    { label: 'Fragment', count: 79, percent: 33.3 },
                    { label: 'Film', count: 26, percent: 11.0 },
                ],
            },
            {
                title: 'Polymer Type (FTIR)',
                subtitle: 'n = 24 representative samples',
                items: [
                    { label: 'PTFE / Fiberglass', count: 9, percent: 37.5 },
                    { label: 'Rubber', count: 7, percent: 29.2 },
                    { label: 'PE (Polyethylene)', count: 4, percent: 16.7 },
                    { label: 'PET', count: 2, percent: 8.3 },
                    { label: 'PP & PPS', count: 2, percent: 8.3 },
                ],
            },
            {
                title: 'Color Distribution',
                subtitle: 'n = 237 particles',
                items: [
                    { label: 'Black', count: 65, percent: 27.4 },
                    { label: 'Blue', count: 58, percent: 24.5 },
                    { label: 'Red', count: 45, percent: 19.0 },
                    { label: 'Purple', count: 27, percent: 11.4 },
                    { label: 'Transparent', count: 17, percent: 7.2 },
                    { label: 'Others (Brown/Orange/Green)', count: 25, percent: 10.5 },
                ],
            },
            {
                title: 'Small-Fraction Dominance (3–594 µm)',
                subtitle: 'Overall range 3.2 – 3,549.4 µm',
                items: [
                    { label: 'Roadside', count: 61, percent: 75.3, unit: '%' },
                    { label: 'Residential', count: 36, percent: 73.5, unit: '%' },
                    { label: 'Waste Site (TPS)', count: 41, percent: 54.0, unit: '%' },
                    { label: 'Urban Forest', count: 15, percent: 48.0, unit: '%' },
                ],
            },
        ],
        mapsTitle: 'Spatial Distribution Maps (ArcGIS)',
        mapsDesc: 'Click any map to open Quick Look and inspect spatial patterns across Pakal District.',
        maps: [
            {
                src: '/images/thesis/map-abundance.jpg',
                title: 'Microplastic Abundance Distribution Map',
                caption: 'Figure 5.6 · Roadside (135.00 particles/kg) and TPS (126.67 particles/kg) form the highest-concentration zones.',
            },
            {
                src: '/images/thesis/map-pakal-geographic.jpg',
                title: 'Geographic Map of Pakal District',
                caption: 'Figure 5.1 · Study boundaries, arterial road network, residential zones, urban forest, and TPS sites.',
            },
            {
                src: '/images/thesis/map-size.jpg',
                title: 'Particle Size Distribution Map',
                caption: 'Figure 5.7 · Dominance of fine 3–594 µm particles along high-traffic and residential corridors.',
            },
            {
                src: '/images/thesis/map-shape.jpg',
                title: 'Particle Shape Distribution Map',
                caption: 'Figure 5.8 · Spatial distribution of Fiber, Fragment, and Film morphologies across land uses.',
            },
            {
                src: '/images/thesis/map-polymer.jpg',
                title: 'Polymer Type Distribution Map (FTIR)',
                caption: 'Figure 5.9 · Spatial distribution of PTFE/Fiberglass, Rubber, PE, PET, PP, and PPS polymers.',
            },
            {
                src: '/images/thesis/map-color.jpg',
                title: 'Particle Color Distribution Map',
                caption: 'Figure 5.10 · Black and blue particle dominance across surface soil sampling zones.',
            },
        ],
        labTitle: 'Microscopy & Field Documentation',
        labDesc: 'Visual verification under Olympus stereomicroscope (Appendix 6) and contamination-free composite soil sampling (Appendix 7).',
        microTitle: 'Stereomicroscope Observations',
        microPhotos: [
            { src: '/images/thesis/micro-3.jpg', title: 'Black Fiber (624.0 µm)', caption: 'Elongated synthetic fiber with calibrated micrometer measurement.' },
            { src: '/images/thesis/micro-5.jpg', title: 'Red Fiber (2,915.2 µm)', caption: 'Long textile-derived synthetic fiber isolated from surface soil.' },
            { src: '/images/thesis/micro-6.jpg', title: 'Black Fragment (110.8 µm)', caption: 'Fine rigid fragment consistent with tire-wear or hard plastic abrasion.' },
            { src: '/images/thesis/micro-4.jpg', title: 'Blue Film (383.1 µm)', caption: 'Thin degraded plastic film originating from flexible packaging.' },
            { src: '/images/thesis/micro-1.jpg', title: 'Blue Fiber', caption: 'Dark-colored fiber identified on a 0.45 µm membrane filter.' },
            { src: '/images/thesis/micro-2.jpg', title: 'Red Fragment', caption: 'Irregular secondary microplastic fragment recovered from soil.' },
        ],
        fieldTitle: 'Field Soil Sampling',
        fieldPhotos: [
            { src: '/images/thesis/field-1.jpg', title: '0–5 cm Topsoil Sampling', caption: 'Surface soil collection using stainless-steel corer/scoop.' },
            { src: '/images/thesis/field-2.jpg', title: 'Composite Point Collection', caption: 'Plastic-free composite soil sampling at designated coordinates.' },
            { src: '/images/thesis/field-3.jpg', title: 'Glass Jar Labeling', caption: 'Sample coding (HK / Urban Forest) on sealed glass containers.' },
            { src: '/images/thesis/field-4.jpg', title: 'Sampling Timestamping', caption: 'Field time logging for sample chain-of-custody traceability.' },
        ],
        summaryTitle: 'Conclusions & Recommendations',
        conclusionsTitle: 'Key Findings',
        conclusions: [
            'Highest microplastic abundance occurred in Roadside (135.00 particles/kg) and TPS (126.67 particles/kg) soils, while Urban Forest recorded the lowest (51.67 particles/kg).',
            'Land-use type significantly affects soil microplastic abundance (Kruskal–Wallis p = 0.012), specifically between Urban Forest and Roadside (Adj. p = 0.013).',
            'Particles were dominated by 3–594 µm size (64.6%), Fiber shape (55.7%), Black (27.4%) & Blue (24.5%) colors, and PTFE/Fiberglass (37.5%) & Rubber (29.2%) polymers.',
        ],
        recommendationsTitle: 'Mitigation Recommendations',
        recommendations: [
            'Strengthen plastic waste containment around TPS and arterial corridors to reduce secondary fragmentation into topsoil.',
            'Expand roadside green-belt vegetation buffers to trap airborne road dust and tire-wear rubber particles.',
            'Adopt periodic GIS-based urban soil monitoring to inform municipal environmental sanitation planning.',
        ],
        backCta: 'Back to Main Portfolio',
    },
};
