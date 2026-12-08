import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Briefcase,
    Check,
    ChevronRight,
    Copy,
    Download,
    ExternalLink,
    FlaskConical,
    Mail,
    MapPin,
    MessageCircle,
    Moon,
    ShieldCheck,
    Sun,
    User,
    X,
} from 'lucide-react';
import {
    PORTFOLIO_CONTENT,
    PORTFOLIO_META,
    type ExperienceCategory,
    type ExperienceItem,
    type GalleryItem,
} from '@/data/portfolio';
import { useAppearance } from '@/hooks/useAppearance';
import { useLang } from '@/hooks/useLang';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Home() {
    const { resolvedAppearance, toggleTheme } = useAppearance();
    const { lang, setLang } = useLang();

    const [photoMode, setPhotoMode] = useState<'grad' | 'formal'>('grad');
    const [activeFilter, setActiveFilter] = useState<'all' | ExperienceCategory>('all');
    const [activeSection, setActiveSection] = useState('overview');
    const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
    const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
    const [emailCopied, setEmailCopied] = useState(false);

    const t = useMemo(() => PORTFOLIO_CONTENT[lang], [lang]);

    useEffect(() => {
        document.title = t.pageTitle;
        requestAnimationFrame(() => window.LiquidGlassRefraction?.refresh());
    }, [t.pageTitle, resolvedAppearance]);

    useScrollReveal([activeFilter]);

    const navItems = useMemo(() => t.sidebar.groups.flatMap((g) => g.items), [t]);

    const primaryCompetencies = useMemo(() => t.competencies.slice(0, 2), [t]);
    const secondaryCompetencies = useMemo(() => t.competencies.slice(2), [t]);

    const filterEntries = useMemo(
        () =>
            Object.entries(t.experienceSection.filters) as [
                'all' | ExperienceCategory,
                string,
            ][],
        [t.experienceSection.filters],
    );
    const activeFilterIndex = Math.max(
        0,
        filterEntries.findIndex(([key]) => key === activeFilter),
    );

    const filteredExperiences = useMemo(
        () =>
            activeFilter === 'all'
                ? t.experiences
                : t.experiences.filter((e) => e.category === activeFilter),
        [activeFilter, t.experiences],
    );

    const heroPhotoSrc =
        photoMode === 'grad' ? PORTFOLIO_META.photos.gradPortrait : PORTFOLIO_META.photos.formal;

    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>('main section[id]');
        if (!sections.length) return;
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                }
            },
            { rootMargin: '-28% 0px -60% 0px', threshold: 0.01 },
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                if (selectedPhoto) {
                    setSelectedPhoto(null);
                } else {
                    setSelectedExperience(null);
                }
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedPhoto]);

    const navigateTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(PORTFOLIO_META.email);
            setEmailCopied(true);
            setTimeout(() => setEmailCopied(false), 2200);
        } catch {
            window.location.href = `mailto:${PORTFOLIO_META.email}`;
        }
    };

    return (
        <div className="font-apple min-h-screen overflow-x-clip text-[#1d1d1f] selection:bg-[#0071e3]/20 dark:text-[#f5f5f7]">
            {/* Floating 52px Apple Liquid Glass Topbar */}
            <div className="no-print sticky top-3 z-40 mx-auto max-w-[1040px] px-4 sm:px-6">
                <header data-refract="" className="glass glass-text rounded-2xl">
                    <div className="flex h-[52px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-5">
                        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                            <a href="#overview" className="flex min-w-0 items-center gap-2">
                                <img
                                    src={PORTFOLIO_META.photos.formal}
                                    alt={PORTFOLIO_META.fullName}
                                    decoding="async"
                                    className="h-7 w-7 shrink-0 rounded-full border border-black/10 object-cover object-top dark:border-white/15"
                                />
                                <span className="truncate text-[13px] font-semibold tracking-tight">
                                    {PORTFOLIO_META.name}
                                </span>
                            </a>
                        </div>

                        <nav className="hidden items-center gap-6 lg:flex" aria-label="Portfolio sections">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`border-b-2 py-1 text-[12.5px] font-medium whitespace-nowrap transition ${
                                        activeSection === item.id
                                            ? 'border-[#0071e3] text-[#0071e3] dark:border-[#0a84ff] dark:text-[#0a84ff]'
                                            : 'border-transparent text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#98989d] dark:hover:text-white'
                                    }`}
                                    onClick={() => navigateTo(item.id)}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </nav>

                        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                            <div
                                className="liquid-glass-pill inline-flex rounded-full p-0.5"
                                role="group"
                                aria-label="Language switch"
                            >
                                {(['id', 'en'] as const).map((code) => (
                                    <button
                                        key={code}
                                        type="button"
                                        className={`rounded-full px-2.5 py-1 text-[12px] font-semibold uppercase transition ${
                                            lang === code
                                                ? 'liquid-glass-active'
                                                : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#98989d] dark:hover:text-white'
                                        }`}
                                        onClick={() => setLang(code)}
                                    >
                                        {code}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-white text-[#1d1d1f] transition hover:bg-[#f5f5f7] dark:border-white/[0.12] dark:bg-[#1c1c1e] dark:text-[#f5f5f7] dark:hover:bg-[#2c2c2e]"
                                title={resolvedAppearance === 'dark' ? t.topbar.lightMode : t.topbar.darkMode}
                                onClick={toggleTheme}
                            >
                                {resolvedAppearance === 'dark' ? (
                                    <Sun className="h-4 w-4" />
                                ) : (
                                    <Moon className="h-4 w-4" />
                                )}
                            </button>

                            <a
                                href="/docs/CV_Aprilia_Dwi_Nadiana.pdf"
                                download="CV_Aprilia_Dwi_Nadiana.pdf"
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-2.5 text-[12px] font-semibold whitespace-nowrap text-[#1d1d1f] transition hover:bg-[#f5f5f7] active:scale-95 dark:border-white/[0.12] dark:bg-[#1c1c1e] dark:text-[#f5f5f7] dark:hover:bg-[#2c2c2e]"
                                title="Download CV (PDF)"
                            >
                                <Download className="h-3.5 w-3.5 shrink-0" />
                                <span>CV</span>
                            </a>
                        </div>
                    </div>
                </header>
            </div>
            <div className="no-print scroll-edge" aria-hidden="true" />

            <main className="mx-auto max-w-[1040px] px-5 pt-10 pb-28 sm:px-8 lg:pb-24">
                <div className="space-y-24">
                    {/* 1. OVERVIEW / HERO */}
                    <section id="overview" className="scroll-mt-20">
                        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                            <div data-reveal className="reveal min-w-0">
                                <p className="text-[13px] font-semibold tracking-tight text-[#0071e3] dark:text-[#0a84ff]">
                                    {t.hero.eyebrow}
                                </p>

                                <h1 className="mt-3 text-[28px] leading-[1.15] font-bold tracking-[-0.025em] break-words text-[#1d1d1f] sm:text-[48px] sm:leading-[1.08] dark:text-white">
                                    {t.hero.headline}
                                </h1>

                                <p className="mt-5 max-w-xl text-[17px] leading-[1.6] text-[#6e6e73] dark:text-[#a1a1a6]">
                                    {t.hero.subheadline}
                                </p>

                                <div className="no-print mt-7 flex flex-wrap items-center gap-4">
                                    <a
                                        href="#contact"
                                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-full bg-[#0071e3] px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#0077ed] sm:min-h-0 sm:w-auto dark:bg-[#0a84ff] dark:hover:bg-[#1e8eff]"
                                    >
                                        <span>{t.hero.ctaPrimary}</span>
                                        <ChevronRight className="h-4 w-4" />
                                    </a>
                                    <a
                                        href="#experience"
                                        className="text-[14px] font-medium text-[#1d1d1f] underline-offset-4 hover:underline dark:text-[#f5f5f7]"
                                    >
                                        {t.hero.ctaSecondary}
                                    </a>
                                    <a
                                        href={PORTFOLIO_META.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[14px] font-medium text-[#0071e3] hover:underline dark:text-[#0a84ff]"
                                    >
                                        <span>LinkedIn</span>
                                        <ExternalLink className="h-3.5 w-3.5" />
                                    </a>
                                </div>
                            </div>

                            <div data-reveal className="reveal-pop reveal-delay-1 mx-auto w-full max-w-[320px]">
                                <div className="lg-card overflow-hidden rounded-xl">
                                    <div className="aspect-[4/5] w-full overflow-hidden">
                                        <img
                                            key={heroPhotoSrc}
                                            src={heroPhotoSrc}
                                            alt={PORTFOLIO_META.fullName}
                                            decoding="async"
                                            fetchPriority="high"
                                            className="h-full w-full object-cover object-top transition-opacity duration-300"
                                        />
                                    </div>
                                </div>
                                <div className="no-print mt-3 flex items-center justify-between text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                    <span>{PORTFOLIO_META.location}</span>
                                    <div className="liquid-glass-pill inline-flex rounded-full p-0.5">
                                        <button
                                            type="button"
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                                                photoMode === 'grad'
                                                    ? 'liquid-glass-active'
                                                    : 'text-[#6e6e73] dark:text-[#98989d]'
                                            }`}
                                            onClick={() => setPhotoMode('grad')}
                                        >
                                            {t.hero.photoModeGrad}
                                        </button>
                                        <button
                                            type="button"
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                                                photoMode === 'formal'
                                                    ? 'liquid-glass-active'
                                                    : 'text-[#6e6e73] dark:text-[#98989d]'
                                            }`}
                                            onClick={() => setPhotoMode('formal')}
                                        >
                                            {t.hero.photoModeFormal}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-black/[0.08] py-6 sm:grid-cols-4 dark:border-white/[0.1]">
                            {t.kpis.map((kpi, idx) => (
                                <div
                                    key={kpi.label}
                                    data-reveal
                                    className={`reveal reveal-delay-${idx + 1}`}
                                >
                                    <div className="tabular-nums text-[20px] font-bold tracking-tight text-[#1d1d1f] dark:text-white">
                                        {kpi.value}
                                    </div>
                                    <div className="mt-1 text-[13px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                                        {kpi.label}
                                    </div>
                                    <div className="mt-0.5 text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                        {kpi.sub}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 2. CORE COMPETENCIES */}
                    <section id="competencies" className="scroll-mt-20">
                        <div data-reveal className="reveal mb-8 max-w-2xl">
                            <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                                {t.competenciesSection.title}
                            </h2>
                            <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#a1a1a6]">
                                {t.competenciesSection.desc}
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            {primaryCompetencies.map((comp, idx) => (
                                <article
                                    key={comp.id}
                                    data-reveal
                                    className={`reveal-pop reveal-delay-${idx + 1} lg-card rounded-xl p-6`}
                                >
                                    <div className="text-[12px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                                        {comp.tag}
                                    </div>
                                    <h3 className="mt-1.5 text-[18px] font-semibold tracking-tight">{comp.title}</h3>
                                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                                        {comp.desc}
                                    </p>
                                    <ul className="mt-4 space-y-1.5">
                                        {comp.items.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2 text-[13.5px] text-[#1d1d1f]/90 dark:text-[#f5f5f7]/90"
                                            >
                                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0071e3] dark:text-[#0a84ff]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>

                        <div className="mt-8 grid gap-8 border-t border-black/[0.08] pt-8 sm:grid-cols-2 dark:border-white/[0.1]">
                            {secondaryCompetencies.map((comp, idx) => (
                                <div
                                    key={comp.id}
                                    data-reveal
                                    className={`reveal reveal-delay-${idx + 1}`}
                                >
                                    <div className="text-[12px] font-semibold text-[#6e6e73] dark:text-[#98989d]">
                                        {comp.tag}
                                    </div>
                                    <h3 className="mt-1 text-[16px] font-semibold tracking-tight">{comp.title}</h3>
                                    <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#a1a1a6]">
                                        {comp.desc}
                                    </p>
                                    <ul className="mt-3 space-y-1 text-[13px] text-[#1d1d1f]/85 dark:text-[#f5f5f7]/85">
                                        {comp.items.map((item) => (
                                            <li key={item}>· {item}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 3. EXPERIENCE */}
                    <section id="experience" className="scroll-mt-20">
                        <div
                            data-reveal
                            className="reveal mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                        >
                            <div className="max-w-xl">
                                <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                                    {t.experienceSection.title}
                                </h2>
                                <p className="mt-2 text-[15px] text-[#6e6e73] dark:text-[#a1a1a6]">
                                    {t.experienceSection.desc}
                                </p>
                            </div>

                            <div
                                data-refract=""
                                className="no-print glass relative grid w-full grid-cols-4 rounded-full p-1 sm:w-auto sm:min-w-[360px]"
                            >
                                <span
                                    aria-hidden="true"
                                    className="liquid-glass-active pointer-events-none absolute inset-y-1 left-1 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                                    style={{
                                        width: `calc((100% - 8px) / ${filterEntries.length})`,
                                        transform: `translateX(${activeFilterIndex * 100}%)`,
                                    }}
                                />
                                {filterEntries.map(([key, label]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        className={`relative z-10 min-h-[38px] rounded-full px-2 text-center text-[12px] font-semibold whitespace-nowrap transition-colors active:scale-[0.97] sm:min-h-[32px] ${
                                            activeFilter === key
                                                ? 'text-[#1d1d1f] dark:text-white'
                                                : 'text-[#6e6e73] hover:text-[#1d1d1f] dark:text-[#98989d] dark:hover:text-white'
                                        }`}
                                        onClick={() => setActiveFilter(key)}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.1] dark:border-white/[0.1]">
                            {filteredExperiences.map((exp, idx) => (
                                <article
                                    key={exp.id}
                                    data-reveal
                                    className={`reveal reveal-delay-${(idx % 3) + 1} group grid cursor-pointer gap-4 py-6 transition hover:bg-[#f5f5f7]/60 sm:px-3 md:grid-cols-[200px_1fr_auto] md:items-start dark:hover:bg-[#1c1c1e]/60`}
                                    onClick={() => setSelectedExperience(exp)}
                                >
                                    <div>
                                        <div className="text-[12px] font-semibold text-[#6e6e73] dark:text-[#98989d]">
                                            {exp.badge}
                                        </div>
                                        <div className="mt-0.5 tabular-nums text-[12.5px] text-[#86868b]">
                                            {exp.period}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-[17px] font-semibold tracking-tight">{exp.role}</h3>
                                        <p className="mt-0.5 text-[13.5px] font-medium text-[#0071e3] dark:text-[#0a84ff]">
                                            {exp.org}
                                            <span className="font-normal text-[#6e6e73] dark:text-[#98989d]">
                                                {' '}
                                                · {exp.location}
                                            </span>
                                        </p>
                                        <p className="mt-2 text-[14px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                                            {exp.summary}
                                        </p>
                                        <p className="mt-2.5 text-[12px] text-[#86868b]">{exp.skills.join(' · ')}</p>
                                        {exp.photos && exp.photos.length > 0 && (
                                            <div className="no-print mt-3 flex flex-wrap items-center gap-2">
                                                {exp.photos.slice(0, 4).map((photo) => (
                                                    <button
                                                        key={photo.src}
                                                        type="button"
                                                        className="group overflow-hidden rounded-lg border border-black/[0.08] bg-[#f5f5f7] transition hover:border-[#0071e3]/60 focus:ring-2 focus:ring-[#0071e3] focus:outline-none dark:border-white/[0.12] dark:bg-[#1c1c1e] dark:hover:border-[#0a84ff]/60"
                                                        title={photo.title}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedPhoto(photo);
                                                        }}
                                                    >
                                                        <img
                                                            src={photo.src}
                                                            alt={photo.title}
                                                            loading="lazy"
                                                            decoding="async"
                                                            className="h-14 w-24 object-cover object-center transition duration-300 group-hover:scale-105"
                                                        />
                                                    </button>
                                                ))}
                                                {exp.photos.length > 4 && (
                                                    <button
                                                        type="button"
                                                        className="inline-flex h-14 items-center justify-center rounded-lg border border-black/[0.08] bg-[#f5f5f7] px-3 text-[12px] font-semibold text-[#0071e3] transition hover:border-[#0071e3]/60 hover:bg-[#ebebf0] dark:border-white/[0.12] dark:bg-[#1c1c1e] dark:text-[#0a84ff] dark:hover:border-[#0a84ff]/60 dark:hover:bg-[#2c2c2e]"
                                                        title={lang === 'id' ? 'Lihat semua dokumentasi' : 'View all documentation'}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedExperience(exp);
                                                        }}
                                                    >
                                                        +{exp.photos.length - 4}
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-end md:gap-1.5 md:pt-1">
                                        <div className="flex items-center gap-1 text-[13px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                                            <span>{t.experienceSection.viewDetail}</span>
                                            <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                                        </div>
                                        <Link
                                            to={`/experience/${exp.id}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="no-print inline-flex items-center gap-1 text-[12px] font-medium text-[#6e6e73] underline-offset-4 hover:text-[#0071e3] hover:underline dark:text-[#98989d] dark:hover:text-[#0a84ff]"
                                        >
                                            <span>{lang === 'id' ? 'Halaman Penuh' : 'Full Page'}</span>
                                            <ExternalLink className="h-3 w-3" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    {/* 4. FEATURED RESEARCH */}
                    <section id="research" className="scroll-mt-20">
                        <div
                            data-reveal
                            className="reveal-pop lg-card rounded-xl p-7 sm:p-9"
                        >
                            <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.9fr]">
                                <div>
                                    <div className="text-[12px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                                        {t.researchSection.eyebrow}
                                    </div>
                                    <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] sm:text-[28px]">
                                        {t.researchSection.title}
                                    </h2>
                                    <p className="mt-3 text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                                        {t.researchSection.subtitle}
                                    </p>

                                    <div className="mt-5 grid grid-cols-3 gap-2 border-y border-black/[0.08] py-4 sm:gap-4 dark:border-white/[0.1]">
                                        <div>
                                            <div className="tabular-nums text-[15px] font-bold sm:text-[18px]">135,0</div>
                                            <div className="text-[11.5px] text-[#6e6e73] dark:text-[#98989d]">
                                                {lang === 'id'
                                                    ? 'partikel/kg (Tepi Jalan)'
                                                    : 'particles/kg (Roadside)'}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="tabular-nums text-[18px] font-bold">237</div>
                                            <div className="text-[11.5px] text-[#6e6e73] dark:text-[#98989d]">
                                                {lang === 'id' ? 'partikel / 24 titik' : 'particles / 24 points'}
                                            </div>
                                        </div>
                                        <div>
                                            <div className="tabular-nums text-[18px] font-bold text-[#0071e3] dark:text-[#0a84ff]">
                                                p = 0,012
                                            </div>
                                            <div className="text-[11.5px] text-[#6e6e73] dark:text-[#98989d]">
                                                Kruskal–Wallis
                                            </div>
                                        </div>
                                    </div>

                                    <div className="no-print mt-6">
                                        <Link
                                            to="/research"
                                            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0071e3] px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#0077ed] sm:min-h-0 sm:w-auto dark:bg-[#0a84ff] dark:hover:bg-[#1e8eff]"
                                        >
                                            <span>
                                                {lang === 'id'
                                                    ? 'Lihat Ringkasan & Hasil Skripsi'
                                                    : 'Explore Full Thesis & Results'}
                                            </span>
                                            <ChevronRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>

                                <Link
                                    to="/research"
                                    className="group block overflow-hidden rounded-xl border border-black/[0.08] bg-white transition hover:border-black/[0.2] dark:border-white/[0.1] dark:hover:border-white/[0.25]"
                                >
                                    <img
                                        src="/images/thesis/map-abundance.jpg"
                                        alt={
                                            lang === 'id'
                                                ? 'Peta Distribusi Kelimpahan Mikroplastik Kec. Pakal'
                                                : 'Microplastic Abundance Distribution Map — Pakal District'
                                        }
                                        loading="lazy"
                                        decoding="async"
                                        className="aspect-[4/3] w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                                    />
                                    <div className="border-t border-black/[0.08] bg-white px-4 py-2.5 text-[12px] font-medium text-[#424245] dark:border-white/[0.1] dark:bg-[#2c2c2e] dark:text-[#d2d2d7]">
                                        {lang === 'id'
                                            ? 'Peta Distribusi Kelimpahan Mikroplastik — Kec. Pakal'
                                            : 'Microplastic Abundance Map — Pakal District'}
                                    </div>
                                </Link>
                            </div>

                            <div className="mt-8 grid gap-6 border-t border-black/[0.08] pt-6 sm:grid-cols-2 lg:grid-cols-4 dark:border-white/[0.1]">
                                {t.researchSection.steps.map((step) => (
                                    <div key={step.num}>
                                        <div className="tabular-nums text-[12px] font-bold text-[#0071e3] dark:text-[#0a84ff]">
                                            {step.num}
                                        </div>
                                        <h3 className="mt-1 text-[14px] font-semibold">{step.title}</h3>
                                        <p className="mt-1 text-[13px] leading-relaxed text-[#6e6e73] dark:text-[#98989d]">
                                            {step.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 border-t border-black/[0.08] pt-4 text-[12.5px] font-medium text-[#424245] dark:border-white/[0.1] dark:text-[#d2d2d7]">
                                {t.researchSection.tools.join(' · ')}
                            </div>
                        </div>
                    </section>

                    {/* 5. EDUCATION & GRADUATION GALLERY */}
                    <section id="education" className="scroll-mt-20">
                        <div data-reveal className="reveal mb-7">
                            <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                                {t.educationSection.title}
                            </h2>
                        </div>

                        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr]">
                            <div>
                                <div className="text-[13px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                                    {t.educationSection.gpa}
                                </div>
                                <h3 className="mt-2 text-[20px] font-semibold tracking-tight">
                                    {t.educationSection.degree}
                                </h3>
                                <p className="mt-1 text-[14px] font-medium text-[#424245] dark:text-[#d2d2d7]">
                                    {t.educationSection.school}
                                </p>
                                <p className="text-[13px] text-[#6e6e73] dark:text-[#98989d]">
                                    {t.educationSection.period}
                                </p>

                                <h4 className="mt-6 text-[13px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                                    {t.educationSection.coursesTitle}
                                </h4>
                                <ul className="mt-2.5 grid gap-x-6 gap-y-1.5 text-[13.5px] text-[#424245] sm:grid-cols-2 dark:text-[#d2d2d7]">
                                    {t.educationSection.courses.map((course) => (
                                        <li key={course}>· {course}</li>
                                    ))}
                                </ul>

                                <div className="mt-7 border-t border-black/[0.08] pt-6 dark:border-white/[0.1]">
                                    <h4 className="text-[13px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                                        {t.educationSection.langTitle}
                                    </h4>
                                    <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-1 text-[13.5px]">
                                        {t.educationSection.languages.map((language) => (
                                            <div key={language.name}>
                                                <strong>{language.name}</strong>
                                                <span className="text-[#6e6e73] dark:text-[#98989d]">
                                                    {' '}
                                                    — {language.level}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="mt-3 text-[13px] text-[#6e6e73] dark:text-[#98989d]">
                                        {t.educationSection.softSkills.join(' · ')}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <div className="overflow-hidden rounded-xl border border-black/[0.08] bg-[#f5f5f7] dark:border-white/[0.1] dark:bg-[#1c1c1e]">
                                    <img
                                        src={PORTFOLIO_META.photos.gradBanner}
                                        alt={PORTFOLIO_META.fullName}
                                        loading="lazy"
                                        decoding="async"
                                        className="aspect-[16/10] w-full cursor-pointer object-cover object-center transition hover:opacity-95"
                                        onClick={() => setSelectedPhoto(t.educationSection.gallery[1])}
                                    />
                                </div>
                                <div className="mt-3 grid grid-cols-4 gap-2.5">
                                    {t.educationSection.gallery.map((photo) => (
                                        <button
                                            key={photo.src}
                                            type="button"
                                            className="overflow-hidden rounded-lg border border-black/[0.08] bg-[#f5f5f7] focus:ring-2 focus:ring-[#0071e3] focus:outline-none dark:border-white/[0.1] dark:bg-[#1c1c1e]"
                                            onClick={() => setSelectedPhoto(photo)}
                                        >
                                            <img
                                                src={photo.src}
                                                alt={photo.title}
                                                loading="lazy"
                                                decoding="async"
                                                className="aspect-[3/4] h-full w-full object-cover object-top transition hover:scale-105"
                                            />
                                        </button>
                                    ))}
                                </div>
                                <p className="mt-2 text-[12px] text-[#86868b]">
                                    {t.educationSection.gallerySubtitle}
                                </p>
                            </div>
                        </div>

                        {/* Official Credentials & Certifications */}
                        <div className="mt-12 border-t border-black/[0.08] pt-8 dark:border-white/[0.1]">
                            <h3 data-reveal className="reveal mb-5 text-[16px] font-semibold tracking-tight">
                                {t.educationSection.credentialsTitle}
                            </h3>
                            <div className="grid gap-5 sm:grid-cols-2">
                                {t.educationSection.credentials.map((cred, idx) => (
                                    <article
                                        key={cred.id}
                                        data-reveal
                                        className={`reveal-pop reveal-delay-${idx + 1} lg-card flex flex-col justify-between overflow-hidden rounded-xl`}
                                    >
                                        <div>
                                            {cred.imageSrc ? (
                                                <button
                                                    type="button"
                                                    className="group block w-full overflow-hidden border-b border-black/[0.08] bg-white text-left dark:border-white/[0.1]"
                                                    onClick={() =>
                                                        setSelectedPhoto({
                                                            src: cred.imageSrc!,
                                                            title: cred.title,
                                                            caption: `${cred.issuer} · ${cred.date} — ${cred.detail}`,
                                                        })
                                                    }
                                                >
                                                    <img
                                                        src={cred.imageSrc}
                                                        alt={cred.title}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                                                    />
                                                </button>
                                            ) : (
                                                <a
                                                    href={cred.pdfUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex aspect-[16/10] w-full flex-col items-center justify-center border-b border-black/[0.08] bg-[#f5f5f7] px-4 text-center transition hover:bg-[#ebebf0] dark:border-white/[0.1] dark:bg-[#26262a] dark:hover:bg-[#2f2f35]"
                                                >
                                                    <span className="text-[11px] font-bold tracking-wider text-[#0071e3] uppercase dark:text-[#4da3ff]">
                                                        KKNI LEVEL 6
                                                    </span>
                                                    <span className="mt-1 text-[13px] font-semibold">
                                                        Tenaga Sanitasi Lingkungan
                                                    </span>
                                                    <span className="mt-0.5 text-[11px] text-[#6e6e73] dark:text-[#98989d]">
                                                        BSrE-BSSN Verified PDF
                                                    </span>
                                                </a>
                                            )}
                                            <div className="p-4">
                                                <div className="text-[11.5px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                                                    {cred.badge}
                                                </div>
                                                <h4 className="mt-1 text-[14.5px] font-semibold leading-snug">
                                                    {cred.title}
                                                </h4>
                                                <p className="mt-1 text-[12px] text-[#6e6e73] dark:text-[#98989d]">
                                                    {cred.issuer} · {cred.date}
                                                </p>
                                                <p className="mt-1.5 text-[12px] text-[#86868b]">
                                                    {cred.detail}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="no-print border-t border-black/[0.06] px-4 py-2.5 dark:border-white/[0.08]">
                                            {cred.pdfUrl ? (
                                                <a
                                                    href={cred.pdfUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0071e3] hover:underline dark:text-[#0a84ff]"
                                                >
                                                    <span>{cred.actionLabel}</span>
                                                    <ExternalLink className="h-3 w-3" />
                                                </a>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0071e3] hover:underline dark:text-[#0a84ff]"
                                                    onClick={() =>
                                                        setSelectedPhoto({
                                                            src: cred.imageSrc!,
                                                            title: cred.title,
                                                            caption: `${cred.issuer} · ${cred.date} — ${cred.detail}`,
                                                        })
                                                    }
                                                >
                                                    <span>{cred.actionLabel}</span>
                                                    <ChevronRight className="h-3.5 w-3.5" />
                                                </button>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* 6. LEADERSHIP & AWARDS */}
                    <section id="leadership" className="scroll-mt-20">
                        <div data-reveal className="reveal mb-7">
                            <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[32px]">
                                {t.leadershipSection.title}
                            </h2>
                        </div>

                        <div className="grid gap-x-10 gap-y-8 border-t border-black/[0.08] pt-8 sm:grid-cols-2 dark:border-white/[0.1]">
                            {t.leadershipSection.items.map((item) => (
                                <article key={item.title}>
                                    <div className="tabular-nums text-[12px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                                        {item.year}
                                    </div>
                                    <h3 className="mt-1 text-[16px] font-semibold tracking-tight">{item.title}</h3>
                                    <p className="mt-0.5 text-[13px] font-medium text-[#6e6e73] dark:text-[#98989d]">
                                        {item.org}
                                    </p>
                                    <p className="mt-2 text-[14px] leading-relaxed text-[#424245] dark:text-[#a1a1a6]">
                                        {item.desc}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </section>

                    {/* 7. CONTACT */}
                    <section
                        id="contact"
                        data-reveal
                        className="reveal scroll-mt-20 border-t border-black/[0.08] pt-12 pb-6 dark:border-white/[0.1]"
                    >
                        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
                            <div>
                                <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-[30px]">
                                    {t.contactSection.title}
                                </h2>
                                <p className="mt-2.5 max-w-md text-[15px] text-[#6e6e73] dark:text-[#a1a1a6]">
                                    {t.contactSection.desc}
                                </p>
                            </div>

                            <div className="divide-y divide-black/[0.08] border-y border-black/[0.08] dark:divide-white/[0.1] dark:border-white/[0.1]">
                                <div className="flex items-center justify-between gap-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <Mail className="h-4 w-4 text-[#6e6e73]" />
                                        <div>
                                            <div className="text-[11px] font-semibold text-[#6e6e73] uppercase">
                                                {t.contactSection.emailLabel}
                                            </div>
                                            <div className="text-[14px] font-medium">{PORTFOLIO_META.email}</div>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0071e3] hover:underline dark:text-[#0a84ff]"
                                        onClick={copyEmail}
                                    >
                                        {emailCopied ? (
                                            <Check className="h-3.5 w-3.5" />
                                        ) : (
                                            <Copy className="h-3.5 w-3.5" />
                                        )}
                                        <span>{emailCopied ? t.contactSection.copied : t.contactSection.copyBtn}</span>
                                    </button>
                                </div>

                                <div className="flex items-center justify-between gap-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <MessageCircle className="h-4 w-4 text-[#6e6e73]" />
                                        <div>
                                            <div className="text-[11px] font-semibold text-[#6e6e73] uppercase">
                                                {t.contactSection.waLabel}
                                            </div>
                                            <div className="text-[14px] font-medium">{PORTFOLIO_META.phoneDisplay}</div>
                                        </div>
                                    </div>
                                    <a
                                        href={`https://wa.me/${PORTFOLIO_META.phoneWa}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0071e3] hover:underline dark:text-[#0a84ff]"
                                    >
                                        <span>{t.contactSection.waBtn}</span>
                                        <ExternalLink className="h-3 w-3" />
                                    </a>
                                </div>

                                <div className="flex items-center justify-between gap-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <ExternalLink className="h-4 w-4 text-[#6e6e73]" />
                                        <div>
                                            <div className="text-[11px] font-semibold text-[#6e6e73] uppercase">
                                                {t.contactSection.liLabel}
                                            </div>
                                            <div className="text-[14px] font-medium">aprilia-dwi-nadiana</div>
                                        </div>
                                    </div>
                                    <a
                                        href={PORTFOLIO_META.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0071e3] hover:underline dark:text-[#0a84ff]"
                                    >
                                        <span>{t.contactSection.liBtn}</span>
                                        <ExternalLink className="h-3 w-3" />
                                    </a>
                                </div>

                                <div className="flex items-center gap-3 py-3.5">
                                    <MapPin className="h-4 w-4 text-[#6e6e73]" />
                                    <div>
                                        <div className="text-[11px] font-semibold text-[#6e6e73] uppercase">
                                            {t.contactSection.locLabel}
                                        </div>
                                        <div className="text-[14px] font-medium">{PORTFOLIO_META.location}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#86868b]">
                            <span>© 2026 {PORTFOLIO_META.fullName}</span>
                            <span>{t.contactSection.footerNote}</span>
                        </footer>
                    </section>
                </div>
            </main>

            {/* Floating iOS 26 Liquid Glass Bottom Tab Bar (Mobile Fitts's Law) */}
            <div className="no-print pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 pb-[env(safe-area-inset-bottom)] lg:hidden">
                <nav
                    data-refract=""
                    aria-label="Mobile navigation"
                    className="glass glass-text pointer-events-auto flex items-center gap-0.5 rounded-full p-1.5"
                >
                    {(
                        [
                            { id: 'overview', label: lang === 'id' ? 'Profil' : 'Profile', Icon: User },
                            { id: 'competencies', label: lang === 'id' ? 'Keahlian' : 'Skills', Icon: ShieldCheck },
                            { id: 'experience', label: lang === 'id' ? 'Karir' : 'Career', Icon: Briefcase },
                            { id: 'research', label: lang === 'id' ? 'Skripsi' : 'Thesis', Icon: FlaskConical },
                            { id: 'contact', label: lang === 'id' ? 'Kontak' : 'Contact', Icon: Mail },
                        ] as const
                    ).map(({ id, label, Icon }) => {
                        const isActive = activeSection === id;
                        return (
                            <button
                                key={id}
                                type="button"
                                onClick={() => navigateTo(id)}
                                className={`flex min-h-[48px] min-w-[58px] flex-col items-center justify-center gap-0.5 rounded-full px-2.5 text-[10px] font-semibold transition-all duration-200 active:scale-95 ${
                                    isActive
                                        ? 'bg-black/[0.08] text-[#0071e3] dark:bg-white/[0.14] dark:text-[#4da3ff]'
                                        : 'text-[#6e6e73] dark:text-[#a1a1a6]'
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                                <span className="truncate">{label}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Experience Detail Modal (Bottom Sheet on Mobile) */}
            {selectedExperience && (
                <div
                    className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
                    role="dialog"
                    aria-modal="true"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setSelectedExperience(null);
                    }}
                >
                    <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-black/[0.1] bg-white p-6 shadow-2xl sm:rounded-2xl sm:p-8 dark:border-white/[0.14] dark:bg-[#1c1c1e]">
                        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-black/15 sm:hidden dark:bg-white/20" />
                        <button
                            type="button"
                            aria-label="Close modal"
                            className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/[0.06] text-[#1d1d1f] transition hover:bg-black/[0.12] dark:bg-white/[0.1] dark:text-white"
                            onClick={() => setSelectedExperience(null)}
                        >
                            <X className="h-4 w-4" />
                        </button>

                        <div className="text-[12px] font-semibold text-[#0071e3] dark:text-[#0a84ff]">
                            {selectedExperience.badge}
                        </div>
                        <h3 className="mt-1.5 text-2xl font-bold tracking-tight">{selectedExperience.role}</h3>
                        <p className="mt-1 text-[14px] font-medium text-[#6e6e73] dark:text-[#98989d]">
                            {selectedExperience.org} · {selectedExperience.location} · {selectedExperience.period}
                        </p>

                        <div className="mt-6 space-y-5">
                            <div>
                                <h4 className="text-[12px] font-semibold text-[#86868b]">
                                    {t.experienceSection.modalLabels.context}
                                </h4>
                                <p className="mt-1.5 text-[14px] leading-relaxed text-[#424245] dark:text-[#d2d2d7]">
                                    {selectedExperience.context}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-[12px] font-semibold text-[#86868b]">
                                    {t.experienceSection.modalLabels.responsibilities}
                                </h4>
                                <ul className="mt-2 space-y-2">
                                    {selectedExperience.responsibilities.map((resp) => (
                                        <li
                                            key={resp}
                                            className="flex items-start gap-2 text-[14px] text-[#1d1d1f] dark:text-[#f5f5f7]"
                                        >
                                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#0071e3] dark:text-[#0a84ff]" />
                                            <span>{resp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="rounded-lg border border-black/[0.08] bg-[#f5f5f7] p-4 dark:border-white/[0.1] dark:bg-white/[0.05]">
                                <h4 className="text-[12px] font-semibold text-[#0071e3] dark:text-[#5ac8fa]">
                                    {t.experienceSection.modalLabels.compliance}
                                </h4>
                                <p className="mt-1 text-[13.5px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                                    {selectedExperience.complianceFocus}
                                </p>
                            </div>

                            <div className="text-[13px] text-[#6e6e73] dark:text-[#98989d]">
                                <span className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                                    {t.experienceSection.modalLabels.skills}:{' '}
                                </span>
                                {selectedExperience.skills.join(' · ')}
                            </div>

                            {selectedExperience.stories && selectedExperience.stories.length > 0 && (
                                <div>
                                    <h4 className="text-[12px] font-semibold text-[#86868b]">
                                        {lang === 'id' ? 'Cerita & Kegiatan Lapangan' : 'Field Stories & Activities'}
                                    </h4>
                                    <div className="mt-2 space-y-1.5">
                                        {selectedExperience.stories.map((story, sIdx) => (
                                            <Link
                                                key={story.id}
                                                to={`/experience/${selectedExperience.id}#${story.id}`}
                                                onClick={() => setSelectedExperience(null)}
                                                className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.08] bg-[#f5f5f7]/70 px-3 py-2 text-[13px] font-medium text-[#1d1d1f] transition hover:border-[#0071e3]/50 hover:text-[#0071e3] dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-[#f5f5f7] dark:hover:border-[#0a84ff]/50 dark:hover:text-[#0a84ff]"
                                            >
                                                <span className="truncate">
                                                    <span className="mr-2 tabular-nums text-[11.5px] font-bold text-[#0071e3] dark:text-[#0a84ff]">
                                                        {String(sIdx + 1).padStart(2, '0')}
                                                    </span>
                                                    {story.title}
                                                </span>
                                                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {selectedExperience.photos && selectedExperience.photos.length > 0 && (
                                <div>
                                    <h4 className="text-[12px] font-semibold text-[#86868b]">
                                        {t.experienceSection.modalLabels.documentation}
                                    </h4>
                                    <div
                                        className={`mt-2 grid gap-3 ${
                                            selectedExperience.photos.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'
                                        }`}
                                    >
                                        {selectedExperience.photos.map((photo, idx, arr) => (
                                            <button
                                                key={photo.src}
                                                type="button"
                                                className={`group overflow-hidden rounded-xl border border-black/[0.08] bg-[#f5f5f7] text-left transition hover:border-[#0071e3]/60 dark:border-white/[0.12] dark:bg-white/[0.04] dark:hover:border-[#0a84ff]/60 ${
                                                    (idx === 0 && arr.length === 3) ||
                                                    (idx === arr.length - 1 && arr.length > 3 && arr.length % 2 === 1)
                                                        ? 'sm:col-span-2'
                                                        : ''
                                                }`}
                                                onClick={() => setSelectedPhoto(photo)}
                                            >
                                                <img
                                                    src={photo.src}
                                                    alt={photo.title}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="aspect-[16/10] w-full object-cover object-center transition duration-500 group-hover:scale-[1.02]"
                                                />
                                                <div className="border-t border-black/[0.06] px-3 py-2 text-[12px] font-medium text-[#424245] dark:border-white/[0.08] dark:text-[#d2d2d7]">
                                                    {photo.title}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                                <Link
                                    to={`/experience/${selectedExperience.id}`}
                                    onClick={() => setSelectedExperience(null)}
                                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0071e3] px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-[#0077ed] active:scale-[0.98] sm:w-auto dark:bg-[#0a84ff] dark:hover:bg-[#1e8eff]"
                                >
                                    <span>
                                        {lang === 'id'
                                            ? 'Baca Cerita & Detail Lengkap'
                                            : 'Read Full Story & Documentation'}
                                    </span>
                                    <ChevronRight className="h-4 w-4" />
                                </Link>

                                <button
                                    type="button"
                                    className="min-h-[44px] w-full rounded-full bg-black/[0.06] text-[14px] font-semibold text-[#1d1d1f] active:scale-[0.98] sm:hidden dark:bg-white/[0.1] dark:text-white"
                                    onClick={() => setSelectedExperience(null)}
                                >
                                    {lang === 'id' ? 'Tutup' : 'Close'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Quick Look Lightbox for Photos (Bottom Sheet on Mobile) */}
            {selectedPhoto && (
                <div
                    className="no-print fixed inset-0 z-[60] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
                    role="dialog"
                    aria-modal="true"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setSelectedPhoto(null);
                    }}
                >
                    <div className="relative w-full max-w-3xl overflow-hidden rounded-t-3xl border border-white/15 bg-[#1c1c1e] text-white shadow-2xl sm:rounded-xl">
                        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                            <span className="text-[13px] font-semibold">{selectedPhoto.title}</span>
                            <button
                                type="button"
                                aria-label="Close Quick Look"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                                onClick={() => setSelectedPhoto(null)}
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="flex max-h-[75vh] items-center justify-center bg-black">
                            <img
                                src={selectedPhoto.src}
                                alt={selectedPhoto.title}
                                className="max-h-[75vh] w-auto object-contain"
                            />
                        </div>
                        <div className="px-4 py-3 text-[13px] text-white/75">{selectedPhoto.caption}</div>
                    </div>
                </div>
            )}
        </div>
    );
}
