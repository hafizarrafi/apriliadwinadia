import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';

export interface LightboxPhoto {
    src: string;
    title: string;
    caption: string;
}

interface PhotoLightboxProps {
    items: LightboxPhoto[];
    activeIndex: number | null;
    onClose: () => void;
    onChangeIndex?: (nextIndex: number) => void;
}

export default function PhotoLightbox({
    items,
    activeIndex,
    onClose,
    onChangeIndex,
}: PhotoLightboxProps) {
    const activePhoto = activeIndex !== null ? (items[activeIndex] ?? null) : null;
    const canNavigate = items.length > 1 && Boolean(onChangeIndex);

    useEffect(() => {
        if (!activePhoto) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (canNavigate && activeIndex !== null && onChangeIndex) {
                if (e.key === 'ArrowLeft') {
                    onChangeIndex((activeIndex - 1 + items.length) % items.length);
                }
                if (e.key === 'ArrowRight') {
                    onChangeIndex((activeIndex + 1) % items.length);
                }
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [activeIndex, activePhoto, canNavigate, items.length, onChangeIndex, onClose]);

    if (!activePhoto) return null;

    return (
        <div
            className="modal-backdrop no-print fixed inset-0 z-[60] flex items-end justify-center bg-black/55 p-0 backdrop-blur-md sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="modal-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-black/[0.08] bg-white/95 text-[#1d1d1f] shadow-2xl backdrop-blur-xl sm:rounded-3xl dark:border-white/[0.14] dark:bg-[#1c1c1e]/95 dark:text-[#f5f5f7]">
                <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-black/15 sm:hidden dark:bg-white/20" />

                {/* Header */}
                <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] px-4 py-3 sm:px-5 dark:border-white/[0.08]">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <span className="truncate text-[13.5px] font-semibold">
                            {activePhoto.title}
                        </span>
                        {items.length > 1 && activeIndex !== null && (
                            <span className="shrink-0 tabular-nums text-[11.5px] font-semibold text-[#6e6e73] dark:text-[#98989d]">
                                {activeIndex + 1} / {items.length}
                            </span>
                        )}
                    </div>
                    <button
                        type="button"
                        aria-label="Close"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/[0.06] text-[#1d1d1f] transition hover:bg-black/[0.12] active:scale-95 dark:bg-white/[0.1] dark:text-white dark:hover:bg-white/[0.18]"
                        onClick={onClose}
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Image Stage */}
                <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#f2f2f7] p-2 sm:p-4 dark:bg-[#111114]">
                    <img
                        src={activePhoto.src}
                        alt={activePhoto.title}
                        className="max-h-[65vh] w-full rounded-xl object-contain"
                    />
                </div>

                {/* Footer Caption + Controls */}
                <div className="flex items-center justify-between gap-4 border-t border-black/[0.06] px-4 py-3 sm:px-5 dark:border-white/[0.08]">
                    <p className="text-[12.5px] leading-relaxed text-[#6e6e73] dark:text-[#a1a1a6]">
                        {activePhoto.caption}
                    </p>
                    {canNavigate && activeIndex !== null && onChangeIndex && (
                        <div className="flex shrink-0 items-center gap-1.5">
                            <button
                                type="button"
                                aria-label="Previous photo"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.06] text-[#1d1d1f] transition hover:bg-black/[0.12] active:scale-95 dark:bg-white/[0.1] dark:text-white dark:hover:bg-white/[0.18]"
                                onClick={() =>
                                    onChangeIndex((activeIndex - 1 + items.length) % items.length)
                                }
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                aria-label="Next photo"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.06] text-[#1d1d1f] transition hover:bg-black/[0.12] active:scale-95 dark:bg-white/[0.1] dark:text-white dark:hover:bg-white/[0.18]"
                                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
