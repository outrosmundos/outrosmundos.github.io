import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react';

export type Locale = 'pt' | 'en';

type LocaleContextValue = {
	locale: Locale;
	setLocale: (locale: Locale) => void;
};

const storageKey = 'outros-mundos-locale';

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStoredLocale(): Locale | null {
	try {
		const stored = window.localStorage.getItem(storageKey);
		if (stored === 'pt' || stored === 'en') {
			return stored;
		}
	} catch {
		return null;
	}

	return null;
}

function readInitialLocale(): Locale {
	const stored = readStoredLocale();
	if (stored) {
		return stored;
	}

	return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt';
}

function persistLocale(locale: Locale) {
	try {
		window.localStorage.setItem(storageKey, locale);
	} catch {
		return;
	}
}

type LocaleProviderProps = {
	children: ReactNode;
};

export function LocaleProvider({ children }: LocaleProviderProps) {
	const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

	const setLocale = (next: Locale) => {
		setLocaleState(next);
		persistLocale(next);
	};

	useEffect(() => {
		document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
		document.title = 'Outros Mundos | Podcast';
	}, [locale]);

	return (
		<LocaleContext.Provider value={{ locale, setLocale }}>
			{children}
		</LocaleContext.Provider>
	);
}

export function useLocale() {
	const value = useContext(LocaleContext);

	if (!value) {
		throw new Error('useLocale must be used within LocaleProvider');
	}

	return value;
}
