import { useEffect } from 'react';

export function useScrollReveal(deps: unknown[] = []) {
    useEffect(() => {
        if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
            document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
        );

        document.querySelectorAll('[data-reveal]').forEach((el) => {
            if (!el.classList.contains('is-visible')) {
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}
