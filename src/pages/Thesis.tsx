import {
    ArrowLeft,
    BarChart3,
    ChevronLeft,
    ChevronRight,
    ClipboardCheck,
    Download,
    FileText,
    Map,
    Microscope,
    Moon,
    Sun,
    X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { thesisData, type ThesisFigure } from '@/data/thesis';
import { useAppearance } from '@/hooks/useAppearance';
import { useLang } from '@/hooks/useLang';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Thesis() {
    const { resolvedAppearance, toggleTheme } = useAppearance();
    const { lang, setLang } = useLang();

    const [lightboxItems, setLightboxItems] = useState<ThesisFigure[]>([]);
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const [activeSection, setActiveSection] = useState('overview');

    const mobileNavRef = useRef<HTMLDivElement | null>(null);
    const mobileTabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
    const isProgrammaticScrollRef = useRef(false);
    const scrollLockTimerRef = useRef<number | null>(null);

    const lockScrollSpy = useCallback(() => {
        isProgrammaticScrollRef.current = true;
        if (scrollLockTimerRef.current !== null) {
            window.clearTimeout(scrollLockTimerRef.current);
        }
        const unlock = () => {
            isProgrammaticScrollRef.current = false;
            if (scrollLockTimerRef.current !== null) {
                window.clearTimeout(scrollLockTimerRef.current);
                scrollLockTimerRef.current = null;
            }
        };
        window.addEventListener('scrollend', unlock, { once: true });
        scrollLockTimerRef.current = window.setTimeout(() => {
            window.removeEventListener('scrollend', unlock);
            unlock();
        }, 850);
    }, []);

    const centerMobileTab = useCallback((id: string) => {
        const container = mobileNavRef.current;
        const link = mobileTabRefs.current[id];
        if (!container || !link) return;
        const targetLeft = link.offsetLeft - (container.clientWidth - link.offsetWidth) / 2;
        container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }, []);

    useEffect(() => {
        centerMobileTab(activeSection);
    }, [activeSection, centerMobileTab]);

    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>('main section[id]');
        if (!sections.length) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (isProgrammaticScrollRef.current) return;
                for (const entry of entries) {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                }
            },
            { rootMargin: '-28% 0px -60% 0px', threshold: 0.01 },
        );
        sections.forEach((s) => observer.observe(s));
        return () => {
            observer.disconnect();
            if (scrollLockTimerRef.current !== null) {
                window.clearTimeout(scrollLockTimerRef.current);
            }
        };
    }, []);

    const t = thesisData[lang];
    const activeFigure =
        lightboxIndex !== null ? (lightboxItems[lightboxIndex] ?? null) : null;

    useEffect(() => {
        document.title = `${t.nav.overview} | Aprilia Dwi Nadiana, S.Tr.Kes`;
        requestAnimationFrame(() => window.LiquidGlassRefraction?.refresh());
    }, [t.nav.overview, resolvedAppearance]);

    useScrollReveal([lang]);

    const openLightbox = (items: ThesisFigure[], index: number) => {
        setLightboxItems(items);
        setLightboxIndex(index);
    };

    const closeLightbox = useCallback(() => setLightboxIndex(null), []);

    const prevFigure = useCallback(() => {
        setLightboxIndex((prev) =>
            prev === null || lightboxItems.length === 0
                ? null
                : (prev - 1 + lightboxItems.length) % lightboxItems.length,
        );
    }, [lightboxItems.length]);

    const nextFigure = useCallback(() => {
        setLightboxIndex((prev) =>
            prev === null || lightboxItems.length === 0
                ? null
                : (prev + 1) % lightboxItems.length,
        );
    }, [lightboxItems.length]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeLightbox();
            if (lightboxIndex !== null && e.key === 'ArrowLeft') prevFigure();
            if (lightboxIndex !== null && e.key === 'ArrowRight') nextFigure();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [closeLightbox, lightboxIndex, nextFigure, prevFigure]);

    return (
        <div className="font-apple min-h-screen overflow-x-clip text-[#1d1d1f] antialiased selection:bg-[#0071e3]/15 selection:text-[#0071e3] dark:text-[#f5f5f7] dark:selection:bg-[#0a84ff]/25">
            {/* Floating 52px Apple Liquid Glass Topbar */}
            <div className="no-print sticky top-3 z-40 mx-auto max-w-[980px] px-4 sm:px-6">
                <header data-refract="" className="glass glass-text rounded-full">
                    <div className="flex h-[52px] items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-5">
                        <Link
                            to="/"
                            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-[#0071e3] transition hover:opacity-80 dark:text-[#0a84ff]"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>{t.backLabel}</span>
                        </Link>

                        <nav className="hidden items-center gap-6 md:flex">
                            {Object.entries(t.nav).map(([key, label]) => (
                                <a
                                    key={key}
                                    href={`#${key}`}
                                    onClick={() => {
                                        lockScrollSpy();
                                        setActiveSection(key);
                                        centerMobileTab(key);
                                    }}
                                    className="whitespace-nowrap text-[12px] font-medium text-[#6e6e73] transition hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-white"
                                >
                                    {label}
                                </a>
                            ))}
                        </nav>

                        <div className="flex shrink-0 items-center gap-2">
                            <div className="liquid-glass-pill inline-flex rounded-full p-0.5 text-[11px] font-semibold">
                                <button
                                    type="button"
                                    className={`rounded-full px-2.5 py-1 transition ${
                                        lang === 'id'
                                            ? 'liquid-glass-active'
                                            : 'text-[#6e6e73] dark:text-[#98989d]'
                                    }`}
                                    onClick={() => setLang('id')}
                                >
                                    ID
                                </button>
                                <button
                                    type="button"
                                    className={`rounded-full px-2.5 py-1 transition ${
                                        lang === 'en'
                                            ? 'liquid-glass-active'
                                            : 'text-[#6e6e73] dark:text-[#98989d]'
                                    }`}
                                    onClick={() => setLang('en')}
                                >
                                    EN
                                </button>
                            </div>

                            <button
                                type="button"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-[#e8e8ed] dark:bg-[#1c1c1e] dark:text-[#f5f5f7] dark:hover:bg-[#2c2c2e]"
                                aria-label="Toggle theme"
                                onClick={toggleTheme}
                            >
                                {resolvedAppearance === 'dark' ? (
                                    <Sun className="h-3.5 w-3.5" />
                                ) : (
                                    <Moon className="h-3.5 w-3.5" />
                                )}
                            </button>

                            <a
                                href="/docs/CV_Aprilia_Dwi_Nadiana.pdf"
                                download="CV_Aprilia_Dwi_Nadiana.pdf"
                                className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#1d1d1f] px-3 text-[11px] font-semibold text-white transition hover:bg-[#333336] active:scale-95 dark:bg-[#f5f5f7] dark:text-[#1d1d1f] dark:hover:bg-white"
                                title="Download CV (PDF)"
                            >
                                <Download className="h-3 w-3" />
                                <span>CV</span>
                            </a>
                        </div>
                    </div>
                </header>
            </div>
            <div className="no-print scroll-edge" aria-hidden="true" />

            <main className="mx-auto max-w-[980px] space-y-20 px-5 pt-12 pb-28 sm:px-8 sm:py-16">
                {/* 1. HERO & EXECUTIVE OUTLINE */}
                <section id="overview" className="scroll-mt-24">
                    <div data-reveal className="reveal">
                        <h1 className="max-w-4xl text-[24px] leading-[1.2] font-bold tracking-[-0.025em] break-words sm:text-[40px] sm:leading-[1.12]">
                            {t.title}
                        </h1>
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-[#6e6e73] dark:text-[#a1a1a6]">
                            <span>{t.meta.author}</span>
                            <span>· {t.meta.institution}</span>
                            <span>· {t.meta.period}</span>
                            <span>· {t.meta.lab}</span>
                        </div>
                        <div className="mt-1.5 text-[12px] text-[#86868b]">
                            {t.meta.advisors} · {t.meta.ethics}
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-6 border-y border-black/[0.08] py-6 sm:grid-cols-4 dark:border-white/[0.1]">
                        {t.kpis.map((kpi, idx) => (
                            <div
                                key={kpi.label}
                                data-reveal
                                className={`reveal reveal-delay-${idx + 1}`}
                            >
                                <div className="tabular-nums text-[22px] font-bold tracking-tight text-[#1d1d1f] dark:text-white">
                                    {kpi.value}
                                </div>
                                <div className="mt-1 text-[13px] font-semibold">{kpi.label}</div>
                                <div className="mt-0.5 text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                    {kpi.sub}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div data-reveal className="reveal mt-10 grid gap-6 md:grid-cols-[0.36fr_1fr]">
                        <h2 className="text-[18px] font-bold tracking-tight">{t.overviewTitle}</h2>
                        <div className="space-y-4 text-[15px] leading-relaxed text-[#424245] dark:text-[#d2d2d7]">
                            {t.overviewParagraphs.map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>
                    </div>

                    <div
                        data-reveal
                        className="reveal-pop lg-card mt-12 rounded-xl p-6 sm:p-7"
                    >
                        <h2 className="text-[16px] font-bold tracking-tight">{t.methodTitle}</h2>
                        <div className="mt-5 grid gap-5 border-t border-black/[0.08] pt-5 sm:grid-cols-2 lg:grid-cols-5 dark:border-white/[0.1]">
                            {t.methods.map((step) => (
                                <div key={step.num}>
                                    <div className="tabular-nums text-[12px] font-bold text-[#0071e3] dark:text-[#0a84ff]">
                                        {step.num}
                                    </div>
                                    <h3 className="mt-1 text-[13.5px] font-semibold">
                                        {step.title}
                                    </h3>
                                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#98989d]">
                                        {step.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 2. QUANTITATIVE RESULTS & CHARACTERIZATION */}
                <section id="results" className="scroll-mt-24">
                    <div data-reveal className="reveal mb-8 max-w-2xl">
                        <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                            {t.resultsTitle}
                        </h2>
                        <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#a1a1a6]">
                            {t.resultsDesc}
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
                        <div
                            data-reveal
                            className="reveal-pop lg-card min-w-0 rounded-xl p-6"
                        >
                            <div className="flex items-baseline justify-between gap-2">
                                <h3 className="text-[16px] font-semibold">{t.abundanceTitle}</h3>
                                <span className="text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                    {t.abundanceUnit}
                                </span>
                            </div>

                            <div className="mt-5 overflow-x-auto border-t border-black/[0.08] pt-4 dark:border-white/[0.1]">
                                <table className="w-full text-left text-[12.5px]">
                                    <thead>
                                        <tr className="text-[#6e6e73] dark:text-[#98989d]">
                                            <th className="pb-2 font-medium">
                                                {t.abundanceHeaders.landUse}
                                            </th>
                                            <th className="pb-2 text-right font-medium">
                                                {t.abundanceHeaders.n}
                                            </th>
                                            <th className="pb-2 text-right font-medium">
                                                {t.abundanceHeaders.mean}
                                            </th>
                                            <th className="pb-2 text-right font-medium">
                                                {t.abundanceHeaders.range}
                                            </th>
                                            <th className="pb-2 text-right font-medium">
                                                {t.abundanceHeaders.total}
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-black/[0.06] tabular-nums dark:divide-white/[0.08]">
                                        {t.abundanceRows.map((row) => (
                                            <tr key={row.landUse}>
                                                <td className="py-2 font-medium">{row.landUse}</td>
                                                <td className="py-2 text-right text-[#6e6e73] dark:text-[#98989d]">
                                                    {row.n}
                                                </td>
                                                <td className="py-2 text-right font-semibold">
                                                    {row.mean.toFixed(2)} ± {row.sd.toFixed(2)}
                                                </td>
                                                <td className="py-2 text-right text-[#6e6e73] dark:text-[#98989d]">
                                                    {row.min} – {row.max}
                                                </td>
                                                <td className="py-2 text-right font-medium">
                                                    {row.total}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div
                            data-reveal
                            className="reveal-pop reveal-delay-1 lg-card rounded-xl p-6"
                        >
                            <h3 className="text-[16px] font-semibold">{t.statsTitle}</h3>
                            <div className="mt-3 rounded-lg border border-black/[0.08] bg-white px-4 py-3 tabular-nums text-[13.5px] font-semibold text-[#0071e3] dark:border-white/[0.1] dark:bg-[#2c2c2e] dark:text-[#0a84ff]">
                                {t.kruskalSummary}
                            </div>
                            <p className="mt-4 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                                {t.pairwiseNote}
                            </p>
                            <div className="mt-4 divide-y divide-black/[0.06] border-t border-black/[0.08] text-[13px] dark:divide-white/[0.08] dark:border-white/[0.1]">
                                {t.pairwiseRows.map((pair) => (
                                    <div
                                        key={pair.pair}
                                        className="flex items-center justify-between py-2.5"
                                    >
                                        <span
                                            className={
                                                pair.significant
                                                    ? 'font-semibold text-[#1d1d1f] dark:text-white'
                                                    : 'text-[#6e6e73] dark:text-[#98989d]'
                                            }
                                        >
                                            {pair.pair}
                                        </span>
                                        <span
                                            className={`tabular-nums font-semibold ${
                                                pair.significant
                                                    ? 'text-[#0071e3] dark:text-[#0a84ff]'
                                                    : 'text-[#6e6e73] dark:text-[#98989d]'
                                            }`}
                                        >
                                            Adj. p = {pair.adjP}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <h3 data-reveal className="reveal mt-12 mb-5 text-[18px] font-bold tracking-tight">
                        {t.charTitle}
                    </h3>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {t.charGroups.map((group, idx) => (
                            <div
                                key={group.title}
                                data-reveal
                                className={`reveal-pop reveal-delay-${(idx % 2) + 1} lg-card rounded-xl p-6`}
                            >
                                <div className="flex items-baseline justify-between gap-2">
                                    <h4 className="text-[15px] font-semibold">{group.title}</h4>
                                    <span className="text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                        {group.subtitle}
                                    </span>
                                </div>
                                <div className="mt-4 space-y-3">
                                    {group.items.map((item) => (
                                        <div key={item.label}>
                                            <div className="flex items-baseline justify-between text-[12.5px]">
                                                <span className="text-[#1d1d1f]/90 dark:text-[#f5f5f7]/90">
                                                    {item.label}
                                                </span>
                                                <span className="tabular-nums font-semibold">
                                                    {item.percent.toFixed(1)}%
                                                    {!item.unit && (
                                                        <span className="font-normal text-[#6e6e73] dark:text-[#98989d]">
                                                            {' '}
                                                            ({item.count})
                                                        </span>
                                                    )}
                                                </span>
                                            </div>
                                            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07] dark:bg-white/[0.1]">
                                                <div
                                                    className="h-full rounded-full bg-[#1d1d1f] dark:bg-[#f5f5f7]"
                                                    style={{ width: `${item.percent}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 3. SPATIAL MAPPING GALLERY */}
                <section id="maps" className="scroll-mt-24">
                    <div data-reveal className="reveal mb-7 max-w-2xl">
                        <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                            {t.mapsTitle}
                        </h2>
                        <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#a1a1a6]">
                            {t.mapsDesc}
                        </p>
                    </div>

                    {t.maps[0] && (
                        <button
                            type="button"
                            data-reveal
                            className="reveal-pop group block w-full overflow-hidden rounded-xl border border-black/[0.08] bg-[#f5f5f7] text-left transition hover:border-black/[0.2] dark:border-white/[0.1] dark:bg-[#1c1c1e] dark:hover:border-white/[0.25]"
                            onClick={() => openLightbox(t.maps, 0)}
                        >
                            <div className="overflow-hidden bg-white">
                                <img
                                    src={t.maps[0].src}
                                    alt={t.maps[0].title}
                                    loading="lazy"
                                    decoding="async"
                                    className="aspect-[16/10] w-full object-contain transition duration-500 group-hover:scale-[1.01]"
                                />
                            </div>
                            <div className="p-5">
                                <h3 className="text-[16px] font-semibold">{t.maps[0].title}</h3>
                                <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#a1a1a6]">
                                    {t.maps[0].caption}
                                </p>
                            </div>
                        </button>
                    )}

                    <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {t.maps.slice(1).map((mapItem, idx) => (
                            <button
                                key={mapItem.src}
                                type="button"
                                data-reveal
                                className={`reveal-pop reveal-delay-${(idx % 3) + 1} group overflow-hidden rounded-xl border border-black/[0.08] bg-[#f5f5f7] text-left transition hover:border-black/[0.2] dark:border-white/[0.1] dark:bg-[#1c1c1e] dark:hover:border-white/[0.25]`}
                                onClick={() => openLightbox(t.maps, idx + 1)}
                            >
                                <div className="overflow-hidden bg-white">
                                    <img
                                        src={mapItem.src}
                                        alt={mapItem.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-[14px] font-semibold">{mapItem.title}</h3>
                                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#98989d]">
                                        {mapItem.caption}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* 4. MICROSCOPE & FIELD DOCUMENTATION */}
                <section id="lab" className="scroll-mt-24">
                    <div data-reveal className="reveal mb-7 max-w-2xl">
                        <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                            {t.labTitle}
                        </h2>
                        <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#a1a1a6]">
                            {t.labDesc}
                        </p>
                    </div>

                    <h3 data-reveal className="reveal mb-4 text-[16px] font-semibold">
                        {t.microTitle}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {t.microPhotos.map((photo, idx) => (
                            <button
                                key={photo.src}
                                type="button"
                                data-reveal
                                className={`reveal-pop reveal-delay-${(idx % 3) + 1} group overflow-hidden rounded-xl border border-black/[0.08] bg-[#f5f5f7] text-left transition hover:border-black/[0.2] dark:border-white/[0.1] dark:bg-[#1c1c1e] dark:hover:border-white/[0.25]`}
                                onClick={() => openLightbox(t.microPhotos, idx)}
                            >
                                <div className="aspect-square overflow-hidden bg-black/5">
                                    <img
                                        src={photo.src}
                                        alt={photo.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-3.5">
                                    <div className="text-[13px] font-semibold">{photo.title}</div>
                                    <p className="mt-0.5 text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                        {photo.caption}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>

                    <h3 data-reveal className="reveal mt-10 mb-4 text-[16px] font-semibold">
                        {t.fieldTitle}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                        {t.fieldPhotos.map((photo, idx) => (
                            <button
                                key={photo.src}
                                type="button"
                                data-reveal
                                className={`reveal-pop reveal-delay-${idx + 1} group overflow-hidden rounded-xl border border-black/[0.08] bg-[#f5f5f7] text-left transition hover:border-black/[0.2] dark:border-white/[0.1] dark:bg-[#1c1c1e] dark:hover:border-white/[0.25]`}
                                onClick={() => openLightbox(t.fieldPhotos, idx)}
                            >
                                <div className="aspect-square overflow-hidden bg-black/5">
                                    <img
                                        src={photo.src}
                                        alt={photo.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-3">
                                    <div className="text-[12.5px] font-semibold">{photo.title}</div>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* 5. CONCLUSIONS & RECOMMENDATIONS */}
                <section id="summary" className="scroll-mt-24">
                    <div data-reveal className="reveal mb-7">
                        <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                            {t.summaryTitle}
                        </h2>
                    </div>

                    <div className="grid gap-8 border-t border-black/[0.08] pt-8 sm:grid-cols-2 dark:border-white/[0.1]">
                        <div data-reveal className="reveal">
                            <h3 className="text-[16px] font-semibold">{t.conclusionsTitle}</h3>
                            <ul className="mt-4 list-disc space-y-3 pl-5 text-[14px] leading-relaxed text-[#424245] dark:text-[#d2d2d7]">
                                {t.conclusions.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div data-reveal className="reveal reveal-delay-1">
                            <h3 className="text-[16px] font-semibold">{t.recommendationsTitle}</h3>
                            <ul className="mt-4 list-disc space-y-3 pl-5 text-[14px] leading-relaxed text-[#424245] dark:text-[#d2d2d7]">
                                {t.recommendations.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="no-print mt-12 border-t border-black/[0.08] pt-8 dark:border-white/[0.1]">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#333336] dark:bg-[#f5f5f7] dark:text-[#1d1d1f] dark:hover:bg-white"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>{t.backCta}</span>
                        </Link>
                    </div>
                </section>
            </main>

            {/* Floating iOS 26 Liquid Glass Bottom Tab Bar (Mobile Fitts's Law) */}
            <div className="no-print pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] md:hidden">
                <nav
                    data-refract=""
                    aria-label="Mobile thesis navigation"
                    className="glass glass-text pointer-events-auto max-w-[calc(100vw-24px)] overflow-hidden rounded-full"
                >
                    <div
                        ref={mobileNavRef}
                        className="relative flex items-center gap-0.5 overflow-x-auto p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        <Link
                            to="/"
                            className="flex min-h-[48px] min-w-[56px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[10px] font-semibold text-[#0071e3] transition active:scale-95 dark:text-[#4da3ff]"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>{t.backLabel}</span>
                        </Link>
                        {(
                            [
                                { id: 'overview', label: t.nav.overview, Icon: FileText },
                                { id: 'results', label: t.nav.results, Icon: BarChart3 },
                                { id: 'maps', label: t.nav.maps, Icon: Map },
                                { id: 'lab', label: t.nav.lab, Icon: Microscope },
                                { id: 'summary', label: t.nav.summary, Icon: ClipboardCheck },
                            ] as const
                        ).map(({ id, label, Icon }) => {
                            const isActive = activeSection === id;
                            return (
                                <a
                                    key={id}
                                    ref={(el) => {
                                        mobileTabRefs.current[id] = el;
                                    }}
                                    href={`#${id}`}
                                    onClick={() => {
                                        lockScrollSpy();
                                        setActiveSection(id);
                                        centerMobileTab(id);
                                    }}
                                    className={`flex min-h-[48px] min-w-[56px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[10px] font-semibold transition active:scale-95 ${
                                        isActive
                                            ? 'bg-black/[0.08] text-[#0071e3] dark:bg-white/[0.14] dark:text-[#4da3ff]'
                                            : 'text-[#6e6e73] dark:text-[#a1a1a6]'
                                    }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    <span className="truncate">{label}</span>
                                </a>
                            );
                        })}
                    </div>
                </nav>
            </div>

            {/* Quick Look Lightbox (Bottom Sheet on Mobile) */}
            {activeFigure && (
                <div
                    className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/85 p-0 backdrop-blur-md sm:items-center sm:p-4"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) closeLightbox();
                    }}
                >
                    <div className="relative w-full max-w-4xl">
                        <button
                            type="button"
                            className="absolute -top-11 right-3 hidden h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:inline-flex"
                            aria-label="Close"
                            onClick={closeLightbox}
                        >
                            <X className="h-4 w-4" />
                        </button>

                        <div className="overflow-hidden rounded-t-3xl bg-white sm:rounded-xl dark:bg-[#1c1c1e]">
                            <img
                                src={activeFigure.src}
                                alt={activeFigure.title}
                                className="max-h-[72vh] w-full bg-white object-contain"
                            />
                            <div className="flex items-center justify-between gap-4 border-t border-black/[0.08] p-4 dark:border-white/[0.1]">
                                <div>
                                    <div className="text-[14px] font-semibold text-[#1d1d1f] dark:text-white">
                                        {activeFigure.title}
                                    </div>
                                    <p className="mt-0.5 text-[12.5px] text-[#6e6e73] dark:text-[#a1a1a6]">
                                        {activeFigure.caption}
                                    </p>
                                </div>
                                {lightboxItems.length > 1 && (
                                    <div className="flex shrink-0 items-center gap-1.5">
                                        <button
                                            type="button"
                                            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-[#e5e5ea] active:scale-95 sm:h-8 sm:w-8 sm:rounded-lg dark:bg-[#2c2c2e] dark:text-white"
                                            onClick={prevFigure}
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                        </button>
                                        <button
                                            type="button"
                                            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-[#e5e5ea] active:scale-95 sm:h-8 sm:w-8 sm:rounded-lg dark:bg-[#2c2c2e] dark:text-white"
                                            onClick={nextFigure}
                                        >
                                            <ChevronRight className="h-4 w-4" />
                                        </button>
                                        <button
                                            type="button"
                                            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/10 text-[#1d1d1f] active:scale-95 sm:hidden dark:bg-white/15 dark:text-white"
                                            aria-label="Close"
                                            onClick={closeLightbox}
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
