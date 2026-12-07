import { useCallback, useState } from 'react';
import type { Lang } from '@/data/portfolio';

export function useLang() {
    const [lang, setLangState] = useState<Lang>(() => {
        if (typeof window === 'undefined') return 'id';
        return window.localStorage.getItem('aprilsporto-lang') === 'en' ? 'en' : 'id';
    });

    const setLang = useCallback((next: Lang) => {
        setLangState(next);
        if (typeof window !== 'undefined') {
            window.localStorage.setItem('aprilsporto-lang', next);
        }
    }, []);

    return { lang, setLang };
}
