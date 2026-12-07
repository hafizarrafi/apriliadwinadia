import { useCallback, useEffect, useState } from 'react';

export type Appearance = 'light' | 'dark' | 'system';
export type ResolvedAppearance = 'light' | 'dark';

function applyTheme(value: Appearance) {
    if (typeof window === 'undefined') return;
    const isDark =
        value === 'dark' ||
        (value === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
}

export function useAppearance() {
    const [appearance, setAppearance] = useState<Appearance>(() => {
        if (typeof window === 'undefined') return 'system';
        return (localStorage.getItem('appearance') as Appearance | null) || 'system';
    });

    const [systemDark, setSystemDark] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        applyTheme(appearance);
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = (e: MediaQueryListEvent) => {
            setSystemDark(e.matches);
            if (appearance === 'system') applyTheme('system');
        };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, [appearance]);

    const resolvedAppearance: ResolvedAppearance =
        appearance === 'system' ? (systemDark ? 'dark' : 'light') : appearance;

    const updateAppearance = useCallback((next: Appearance) => {
        setAppearance(next);
        localStorage.setItem('appearance', next);
        applyTheme(next);
    }, []);

    const toggleTheme = useCallback(() => {
        updateAppearance(resolvedAppearance === 'dark' ? 'light' : 'dark');
    }, [resolvedAppearance, updateAppearance]);

    return { appearance, resolvedAppearance, updateAppearance, toggleTheme };
}
