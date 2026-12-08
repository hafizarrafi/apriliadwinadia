import {
    ArrowLeft,
    Briefcase,
    Camera,
    ChevronLeft,
    ChevronRight,
    ClipboardCheck,
    Download,
    FileText,
    Moon,
    Sun,
    X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PORTFOLIO_CONTENT, type GalleryItem } from '@/data/portfolio';
import { useAppearance } from '@/hooks/useAppearance';
import { useLang } from '@/hooks/useLang';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function ExperienceDetail() {
    const { id } = useParams<{ id: string }>();
    const { resolvedAppearance, toggleTheme } = useAppearance();
    const { lang, setLang } = useLang();

    const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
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

    const centerMobileTab = useCallback((sectionId: string) => {
        const container = mobileNavRef.current;
        const link = mobileTabRefs.current[sectionId];
        if (!container || !link) return;
        const targetLeft = link.offsetLeft - (container.clientWidth - link.offsetWidth) / 2;
        container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }, []);

    useEffect(() => {
        centerMobileTab(activeSection);
    }, [activeSection, centerMobileTab]);

    useEffect(() => {
        setActiveSection('overview');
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
    }, [id]);

    const locale = PORTFOLIO_CONTENT[lang];
    const experiences = locale.experiences;
    const expIndex = experiences.findIndex((item) => item.id === id);
    const exp = expIndex >= 0 ? experiences[expIndex] : undefined;

    const prevExp = expIndex > 0 ? experiences[expIndex - 1] : undefined;
    const nextExp =
        expIndex >= 0 && expIndex < experiences.length - 1
            ? experiences[expIndex + 1]
            : undefined;

    const allPhotos = useMemo(() => {
        if (!exp) return [];
        const seen = new Set<string>();
        const merged: GalleryItem[] = [];
        const pushUnique = (photo: GalleryItem) => {
            if (!seen.has(photo.src)) {
                seen.add(photo.src);
                merged.push(photo);
            }
        };
        exp.photos?.forEach(pushUnique);
        exp.stories?.forEach((story) => story.photos.forEach(pushUnique));
        return merged;
    }, [exp]);

    const activePhoto =
        lightboxIndex !== null ? (lightboxItems[lightboxIndex] ?? null) : null;

    useEffect(() => {
        if (!exp) return;
        document.title = `${exp.role} · ${exp.org} | Aprilia Dwi Nadiana, S.Tr.Kes`;
        requestAnimationFrame(() => window.LiquidGlassRefraction?.refresh());
    }, [exp, resolvedAppearance]);

    useScrollReveal([lang, id]);

    const openLightbox = (items: GalleryItem[], index: number) => {
        setLightboxItems(items);
        setLightboxIndex(index);
    };

    const closeLightbox = useCallback(() => setLightboxIndex(null), []);

    const prevPhoto = useCallback(() => {
        setLightboxIndex((prev) =>
            prev === null || lightboxItems.length === 0
                ? null
                : (prev - 1 + lightboxItems.length) % lightboxItems.length,
        );
    }, [lightboxItems.length]);

    const nextPhoto = useCallback(() => {
        setLightboxIndex((prev) =>
            prev === null || lightboxItems.length === 0
                ? null
                : (prev + 1) % lightboxItems.length,
        );
    }, [lightboxItems.length]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeLightbox();
            if (lightboxIndex !== null && e.key === 'ArrowLeft') prevPhoto();
            if (lightboxIndex !== null && e.key === 'ArrowRight') nextPhoto();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [closeLightbox, lightboxIndex, nextPhoto, prevPhoto]);

    if (!exp) {
        return <Navigate to="/" replace />;
    }

    const labels =
        lang === 'id'
            ? {
                  backLabel: 'Portofolio',
                  backCta: 'Kembali ke Portofolio',
                  nav: [
                      { id: 'overview', label: 'Ringkasan', Icon: FileText },
                      ...(exp.stories && exp.stories.length > 0
                          ? [{ id: 'stories', label: 'Kegiatan', Icon: Briefcase }]
                          : []),
                      { id: 'responsibilities', label: 'Tanggung Jawab', Icon: ClipboardCheck },
                      ...(allPhotos.length > 0
                          ? [{ id: 'gallery', label: 'Galeri', Icon: Camera }]
                          : []),
                  ],
                  kpis: [
                      { label: 'Institusi', value: exp.org },
                      { label: 'Periode', value: exp.period },
                      { label: 'Lokasi', value: exp.location },
                      {
                          label: 'Dokumentasi',
                          value:
                              exp.stories && exp.stories.length > 0
                                  ? `${exp.stories.length} Cerita · ${allPhotos.length} Foto`
                                  : allPhotos.length > 0
                                    ? `${allPhotos.length} Foto`
                                    : `${exp.responsibilities.length} Poin Utama`,
                      },
                  ],
                  contextTitle: 'Konteks Operasional',
                  storiesTitle: 'Dokumentasi Kegiatan',
                  takeawayLabel: 'Pembelajaran Utama',
                  respTitle: 'Tanggung Jawab Utama & Fokus Standar',
                  complianceTitle: 'Fokus Kepatuhan & Regulasi',
                  skillsTitle: 'Kompetensi Terkait',
                  galleryTitle: 'Galeri Dokumentasi Lapangan',
                  prevLabel: 'Pengalaman Sebelumnya',
                  nextLabel: 'Pengalaman Berikutnya',
              }
            : {
                  backLabel: 'Portfolio',
                  backCta: 'Back to Portfolio',
                  nav: [
                      { id: 'overview', label: 'Overview', Icon: FileText },
                      ...(exp.stories && exp.stories.length > 0
                          ? [{ id: 'stories', label: 'Activities', Icon: Briefcase }]
                          : []),
                      { id: 'responsibilities', label: 'Responsibilities', Icon: ClipboardCheck },
                      ...(allPhotos.length > 0
                          ? [{ id: 'gallery', label: 'Gallery', Icon: Camera }]
                          : []),
                  ],
                  kpis: [
                      { label: 'Organization', value: exp.org },
                      { label: 'Period', value: exp.period },
                      { label: 'Location', value: exp.location },
                      {
                          label: 'Documentation',
                          value:
                              exp.stories && exp.stories.length > 0
                                  ? `${exp.stories.length} Stories · ${allPhotos.length} Photos`
                                  : allPhotos.length > 0
                                    ? `${allPhotos.length} Photos`
                                    : `${exp.responsibilities.length} Key Items`,
                      },
                  ],
                  contextTitle: 'Operational Context',
                  storiesTitle: 'Field Activities',
                  takeawayLabel: 'Key Takeaway',
                  respTitle: 'Key Responsibilities & Standards Focus',
                  complianceTitle: 'Compliance & Regulatory Focus',
                  skillsTitle: 'Related Competencies',
                  galleryTitle: 'Field Documentation Gallery',
                  prevLabel: 'Previous Experience',
                  nextLabel: 'Next Experience',
              };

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
                            <span>{labels.backLabel}</span>
                        </Link>

                        <nav className="hidden items-center gap-6 md:flex">
                            {labels.nav.map((item) => (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={() => {
                                        lockScrollSpy();
                                        setActiveSection(item.id);
                                        centerMobileTab(item.id);
                                    }}
                                    className="whitespace-nowrap text-[12px] font-medium text-[#6e6e73] transition hover:text-[#1d1d1f] dark:text-[#a1a1a6] dark:hover:text-white"
                                >
                                    {item.label}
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
                {/* 1. OVERVIEW */}
                <section id="overview" className="scroll-mt-24">
                    <div data-reveal className="reveal">
                        <div className="text-[12px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                            {exp.badge}
                        </div>
                        <h1 className="mt-2.5 max-w-4xl text-[26px] leading-[1.18] font-bold tracking-[-0.025em] break-words sm:text-[40px] sm:leading-[1.12]">
                            {exp.role}
                        </h1>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[14px] font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
                            <span className="text-[#0071e3] dark:text-[#0a84ff]">{exp.org}</span>
                            <span>· {exp.location}</span>
                            <span>· {exp.period}</span>
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-6 border-y border-black/[0.08] py-5 sm:grid-cols-4 dark:border-white/[0.1]">
                        {labels.kpis.map((kpi, idx) => (
                            <div
                                key={kpi.label}
                                data-reveal
                                className={`reveal reveal-delay-${idx + 1}`}
                            >
                                <div className="text-[11.5px] font-semibold text-[#6e6e73] dark:text-[#98989d]">
                                    {kpi.label}
                                </div>
                                <div className="mt-1 text-[14px] font-semibold tracking-tight text-[#1d1d1f] dark:text-white">
                                    {kpi.value}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div data-reveal className="reveal mt-9 grid gap-6 md:grid-cols-[0.34fr_1fr]">
                        <h2 className="text-[18px] font-bold tracking-tight">
                            {labels.contextTitle}
                        </h2>
                        <div className="space-y-4 text-[15px] leading-relaxed text-[#424245] dark:text-[#d2d2d7]">
                            <p>{exp.summary}</p>
                            <p>{exp.context}</p>
                        </div>
                    </div>
                </section>

                {/* 2. FIELD STORIES 1 BY 1 */}
                {exp.stories && exp.stories.length > 0 && (
                    <section id="stories" className="scroll-mt-24">
                        <div data-reveal className="reveal mb-8 max-w-2xl">
                            <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                                {labels.storiesTitle}
                            </h2>
                        </div>

                        <div className="space-y-8">
                            {exp.stories.map((story) => (
                                <article
                                    key={story.id}
                                    id={story.id}
                                    data-reveal
                                    className="reveal-pop lg-card scroll-mt-24 rounded-xl p-6 sm:p-8"
                                >
                                    <span className="text-[12px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                                        {story.tag}
                                    </span>

                                    <h3 className="mt-2 text-[20px] font-bold tracking-tight sm:text-[24px]">
                                        {story.title}
                                    </h3>
                                    <p className="mt-1.5 text-[14.5px] font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
                                        {story.summary}
                                    </p>

                                    <div className="mt-5 space-y-3.5 border-t border-black/[0.08] pt-5 text-[14.5px] leading-relaxed text-[#424245] dark:border-white/[0.1] dark:text-[#d2d2d7]">
                                        {story.paragraphs.map((para, pIdx) => (
                                            <p key={pIdx}>{para}</p>
                                        ))}
                                    </div>

                                    {story.takeaway && (
                                        <div className="mt-5 rounded-lg border border-black/[0.08] bg-[#f5f5f7] px-4 py-3 dark:border-white/[0.1] dark:bg-white/[0.05]">
                                            <div className="text-[11.5px] font-semibold text-[#0071e3] dark:text-[#5ac8fa]">
                                                {labels.takeawayLabel}
                                            </div>
                                            <p className="mt-0.5 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                                                {story.takeaway}
                                            </p>
                                        </div>
                                    )}

                                    {story.photos.length > 0 && (
                                        <div
                                            className={`mt-6 grid gap-3 ${
                                                story.photos.length === 1
                                                    ? 'grid-cols-1'
                                                    : 'sm:grid-cols-2'
                                            }`}
                                        >
                                            {story.photos.map((photo, pIdx, arr) => (
                                                <button
                                                    key={photo.src}
                                                    type="button"
                                                    className={`group overflow-hidden rounded-xl border border-black/[0.08] bg-[#f5f5f7] text-left transition hover:border-[#0071e3]/60 dark:border-white/[0.12] dark:bg-white/[0.04] dark:hover:border-[#0a84ff]/60 ${
                                                        pIdx === 0 && arr.length === 3
                                                            ? 'sm:col-span-2'
                                                            : ''
                                                    }`}
                                                    onClick={() => openLightbox(story.photos, pIdx)}
                                                >
                                                    <img
                                                        src={photo.src}
                                                        alt={photo.title}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="aspect-[16/10] w-full object-cover object-center transition duration-500 group-hover:scale-[1.02]"
                                                    />
                                                    <div className="border-t border-black/[0.06] px-3.5 py-2.5 text-[12px] font-medium text-[#424245] dark:border-white/[0.08] dark:text-[#d2d2d7]">
                                                        {photo.title}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {/* 3. RESPONSIBILITIES & COMPLIANCE */}
                <section id="responsibilities" className="scroll-mt-24">
                    <div data-reveal className="reveal mb-6">
                        <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[30px]">
                            {labels.respTitle}
                        </h2>
                    </div>

                    <div className="grid gap-8 border-t border-black/[0.08] pt-7 md:grid-cols-[1.25fr_0.9fr] dark:border-white/[0.1]">
                        <div data-reveal className="reveal">
                            <ul className="list-disc space-y-3 pl-5 text-[14.5px] leading-relaxed text-[#1d1d1f] dark:text-[#f5f5f7]">
                                {exp.responsibilities.map((resp) => (
                                    <li key={resp}>{resp}</li>
                                ))}
                            </ul>
                        </div>

                        <div data-reveal className="reveal reveal-delay-1 space-y-5">
                            <div className="lg-card rounded-xl p-5">
                                <h3 className="text-[12px] font-semibold text-[#0071e3] dark:text-[#5ac8fa]">
                                    {labels.complianceTitle}
                                </h3>
                                <p className="mt-1.5 text-[14px] leading-relaxed font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                                    {exp.complianceFocus}
                                </p>
                            </div>

                            <div className="lg-card rounded-xl p-5">
                                <h3 className="text-[12px] font-semibold text-[#6e6e73] dark:text-[#98989d]">
                                    {labels.skillsTitle}
                                </h3>
                                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#424245] dark:text-[#d2d2d7]">
                                    {exp.skills.join(' · ')}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. FULL GALLERY */}
                {allPhotos.length > 0 && (
                    <section id="gallery" className="scroll-mt-24">
                        <div data-reveal className="reveal mb-6">
                            <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[30px]">
                                {labels.galleryTitle}
                            </h2>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {allPhotos.map((photo, idx) => (
                                <button
                                    key={photo.src}
                                    type="button"
                                    data-reveal
                                    className="reveal-pop group lg-card overflow-hidden rounded-xl text-left transition hover:border-[#0071e3]/60 dark:hover:border-[#0a84ff]/60"
                                    onClick={() => openLightbox(allPhotos, idx)}
                                >
                                    <img
                                        src={photo.src}
                                        alt={photo.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="aspect-[4/3] w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                                    />
                                    <div className="border-t border-black/[0.06] px-3.5 py-2.5 dark:border-white/[0.08]">
                                        <div className="line-clamp-1 text-[12.5px] font-semibold">
                                            {photo.title}
                                        </div>
                                        <div className="mt-0.5 line-clamp-2 text-[11.5px] text-[#6e6e73] dark:text-[#98989d]">
                                            {photo.caption}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                )}

                {/* PREV / NEXT EXPERIENCE + BACK CTA */}
                <section className="no-print border-t border-black/[0.08] pt-10 dark:border-white/[0.1]">
                    {(prevExp || nextExp) && (
                        <div className="mb-8 grid gap-4 sm:grid-cols-2">
                            {prevExp ? (
                                <Link
                                    to={`/experience/${prevExp.id}`}
                                    className="lg-card group flex items-center justify-between gap-3 rounded-xl p-4 transition hover:border-[#0071e3]/50 dark:hover:border-[#0a84ff]/50"
                                >
                                    <div className="min-w-0">
                                        <div className="text-[11.5px] font-semibold text-[#6e6e73] dark:text-[#98989d]">
                                            {labels.prevLabel}
                                        </div>
                                        <div className="mt-1 truncate text-[14.5px] font-semibold group-hover:text-[#0071e3] dark:group-hover:text-[#0a84ff]">
                                            {prevExp.role}
                                        </div>
                                        <div className="truncate text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                            {prevExp.org}
                                        </div>
                                    </div>
                                </Link>
                            ) : (
                                <div className="hidden sm:block" />
                            )}

                            {nextExp && (
                                <Link
                                    to={`/experience/${nextExp.id}`}
                                    className="lg-card group flex items-center justify-end gap-3 rounded-xl p-4 text-right transition hover:border-[#0071e3]/50 dark:hover:border-[#0a84ff]/50"
                                >
                                    <div className="min-w-0">
                                        <div className="text-[11.5px] font-semibold text-[#6e6e73] dark:text-[#98989d]">
                                            {labels.nextLabel}
                                        </div>
                                        <div className="mt-1 truncate text-[14.5px] font-semibold group-hover:text-[#0071e3] dark:group-hover:text-[#0a84ff]">
                                            {nextExp.role}
                                        </div>
                                        <div className="truncate text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                            {nextExp.org}
                                        </div>
                                    </div>
                                </Link>
                            )}
                        </div>
                    )}

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#333336] dark:bg-[#f5f5f7] dark:text-[#1d1d1f] dark:hover:bg-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>{labels.backCta}</span>
                    </Link>
                </section>
            </main>

            {/* Floating iOS 26 Liquid Glass Bottom Tab Bar */}
            <div className="no-print pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] md:hidden">
                <nav
                    data-refract=""
                    aria-label="Mobile experience navigation"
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
                            <span>{labels.backLabel}</span>
                        </Link>
                        {labels.nav.map(({ id: sectionId, label, Icon }) => {
                            const isActive = activeSection === sectionId;
                            return (
                                <a
                                    key={sectionId}
                                    ref={(el) => {
                                        mobileTabRefs.current[sectionId] = el;
                                    }}
                                    href={`#${sectionId}`}
                                    onClick={() => {
                                        lockScrollSpy();
                                        setActiveSection(sectionId);
                                        centerMobileTab(sectionId);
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

            {/* Quick Look Lightbox */}
            {activePhoto && (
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
                                src={activePhoto.src}
                                alt={activePhoto.title}
                                className="max-h-[72vh] w-full bg-black object-contain"
                            />
                            <div className="flex items-center justify-between gap-4 border-t border-black/[0.08] p-4 dark:border-white/[0.1]">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[14px] font-semibold text-[#1d1d1f] dark:text-white">
                                            {activePhoto.title}
                                        </span>
                                        {lightboxItems.length > 1 && lightboxIndex !== null && (
                                            <span className="tabular-nums text-[11.5px] font-semibold text-[#86868b]">
                                                {lightboxIndex + 1} / {lightboxItems.length}
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-0.5 text-[12.5px] text-[#6e6e73] dark:text-[#a1a1a6]">
                                        {activePhoto.caption}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                    {lightboxItems.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-[#e5e5ea] active:scale-95 sm:h-8 sm:w-8 sm:rounded-lg dark:bg-[#2c2c2e] dark:text-white"
                                                onClick={prevPhoto}
                                            >
                                                <ChevronLeft className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition hover:bg-[#e5e5ea] active:scale-95 sm:h-8 sm:w-8 sm:rounded-lg dark:bg-[#2c2c2e] dark:text-white"
                                                onClick={nextPhoto}
                                            >
                                                <ChevronRight className="h-4 w-4" />
                                            </button>
                                        </>
                                    )}
                                    <button
                                        type="button"
                                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/10 text-[#1d1d1f] active:scale-95 sm:hidden dark:bg-white/15 dark:text-white"
                                        aria-label="Close"
                                        onClick={closeLightbox}
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
