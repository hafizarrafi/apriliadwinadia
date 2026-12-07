/// <reference types="vite/client" />

interface Window {
    LiquidGlassRefraction?: {
        refresh: () => void;
        supported: boolean;
        modeOf: (el: Element) => string | null;
    };
}
