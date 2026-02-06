import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';
type Language = 'uk' | 'en';
type DayStart = '07:00' | '08:00' | '09:00';
type SlotDuration = 15 | 30 | 60;

interface SettingsContextType {
    // Theme
    theme: Theme;
    setTheme: (theme: Theme) => void;
    isDarkMode: boolean;

    // Language
    language: Language;
    setLanguage: (lang: Language) => void;

    // Schedule settings
    dayStartTime: DayStart;
    setDayStartTime: (time: DayStart) => void;
    slotDuration: SlotDuration;
    setSlotDuration: (duration: SlotDuration) => void;

    // Notifications settings
    emailNotifications: boolean;
    setEmailNotifications: (enabled: boolean) => void;
    smsNotifications: boolean;
    setSmsNotifications: (enabled: boolean) => void;
    soundEnabled: boolean;
    setSoundEnabled: (enabled: boolean) => void;

    // Profile
    clinicName: string;
    setClinicName: (name: string) => void;
    clinicAddress: string;
    setClinicAddress: (address: string) => void;
    clinicPhone: string;
    setClinicPhone: (phone: string) => void;

    // Security
    twoFactorAuth: boolean;
    setTwoFactorAuth: (enabled: boolean) => void;
    autoLogout: boolean;
    setAutoLogout: (enabled: boolean) => void;

    // Data
    automaticBackup: boolean;
    setAutomaticBackup: (enabled: boolean) => void;
}

const SettingsContext = createContext<SettingsContextType | null>(null);

// Local storage keys
const STORAGE_KEYS = {
    theme: 'vivo-theme',
    language: 'vivo-language',
    dayStartTime: 'vivo-day-start',
    slotDuration: 'vivo-slot-duration',
    emailNotifications: 'vivo-email-notifications',
    smsNotifications: 'vivo-sms-notifications',
    soundEnabled: 'vivo-sound',
    clinicName: 'vivo-clinic-name',
    clinicAddress: 'vivo-clinic-address',
    clinicPhone: 'vivo-clinic-phone',
    twoFactorAuth: 'vivo-2fa',
    autoLogout: 'vivo-auto-logout',
    automaticBackup: 'vivo-auto-backup',
};

export function SettingsProvider({ children }: { children: ReactNode }) {
    // Theme
    const [theme, setThemeState] = useState<Theme>(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.theme);
        return (saved as Theme) || 'light';
    });

    const [isDarkMode, setIsDarkMode] = useState(false);

    // Language
    const [language, setLanguageState] = useState<Language>(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.language);
        return (saved as Language) || 'uk';
    });

    // Schedule settings
    const [dayStartTime, setDayStartTimeState] = useState<DayStart>(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.dayStartTime);
        return (saved as DayStart) || '08:00';
    });

    const [slotDuration, setSlotDurationState] = useState<SlotDuration>(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.slotDuration);
        return parseInt(saved || '30', 10) as SlotDuration || 30;
    });

    // Notifications
    const [emailNotifications, setEmailNotificationsState] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.emailNotifications);
        return saved !== 'false';
    });

    const [smsNotifications, setSmsNotificationsState] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.smsNotifications);
        return saved !== 'false';
    });

    const [soundEnabled, setSoundEnabledState] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEYS.soundEnabled);
        return saved !== 'false';
    });

    // Profile
    const [clinicName, setClinicNameState] = useState(() => {
        return localStorage.getItem(STORAGE_KEYS.clinicName) || 'ViVo Dental';
    });

    const [clinicAddress, setClinicAddressState] = useState(() => {
        return localStorage.getItem(STORAGE_KEYS.clinicAddress) || 'м. Київ, вул. Хрещатик 1';
    });

    const [clinicPhone, setClinicPhoneState] = useState(() => {
        return localStorage.getItem(STORAGE_KEYS.clinicPhone) || '+380 44 123 4567';
    });

    // Theme effect
    useEffect(() => {
        const root = document.documentElement;
        let dark = false;

        if (theme === 'system') {
            dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        } else {
            dark = theme === 'dark';
        }

        setIsDarkMode(dark);

        if (dark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    // System theme change listener
    useEffect(() => {
        if (theme !== 'system') return;

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handler = (e: MediaQueryListEvent) => {
            setIsDarkMode(e.matches);
            if (e.matches) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        };

        mediaQuery.addEventListener('change', handler);
        return () => mediaQuery.removeEventListener('change', handler);
    }, [theme]);

    // Setters with localStorage
    const setTheme = (t: Theme) => {
        localStorage.setItem(STORAGE_KEYS.theme, t);
        setThemeState(t);
    };

    const setLanguage = (l: Language) => {
        localStorage.setItem(STORAGE_KEYS.language, l);
        setLanguageState(l);
    };

    const setDayStartTime = (t: DayStart) => {
        localStorage.setItem(STORAGE_KEYS.dayStartTime, t);
        setDayStartTimeState(t);
    };

    const setSlotDuration = (d: SlotDuration) => {
        localStorage.setItem(STORAGE_KEYS.slotDuration, String(d));
        setSlotDurationState(d);
    };

    const setEmailNotifications = (enabled: boolean) => {
        localStorage.setItem(STORAGE_KEYS.emailNotifications, String(enabled));
        setEmailNotificationsState(enabled);
    };

    const setSmsNotifications = (enabled: boolean) => {
        localStorage.setItem(STORAGE_KEYS.smsNotifications, String(enabled));
        setSmsNotificationsState(enabled);
    };

    const setSoundEnabled = (enabled: boolean) => {
        localStorage.setItem(STORAGE_KEYS.soundEnabled, String(enabled));
        setSoundEnabledState(enabled);
    };

    const setClinicName = (name: string) => {
        localStorage.setItem(STORAGE_KEYS.clinicName, name);
        setClinicNameState(name);
    };

    const setClinicAddress = (address: string) => {
        localStorage.setItem(STORAGE_KEYS.clinicAddress, address);
        setClinicAddressState(address);
    };

    const setClinicPhone = (phone: string) => {
        localStorage.setItem(STORAGE_KEYS.clinicPhone, phone);
        setClinicPhoneState(phone);
    };

    // Security
    const [twoFactorAuth, setTwoFactorAuthState] = useState(() => {
        return localStorage.getItem(STORAGE_KEYS.twoFactorAuth) === 'true';
    });

    const [autoLogout, setAutoLogoutState] = useState(() => {
        return localStorage.getItem(STORAGE_KEYS.autoLogout) !== 'false';
    });

    // Data
    const [automaticBackup, setAutomaticBackupState] = useState(() => {
        return localStorage.getItem(STORAGE_KEYS.automaticBackup) !== 'false';
    });

    // Setters
    const setTwoFactorAuth = (enabled: boolean) => {
        localStorage.setItem(STORAGE_KEYS.twoFactorAuth, String(enabled));
        setTwoFactorAuthState(enabled);
    };

    const setAutoLogout = (enabled: boolean) => {
        localStorage.setItem(STORAGE_KEYS.autoLogout, String(enabled));
        setAutoLogoutState(enabled);
    };

    const setAutomaticBackup = (enabled: boolean) => {
        localStorage.setItem(STORAGE_KEYS.automaticBackup, String(enabled));
        setAutomaticBackupState(enabled);
    };

    const value: SettingsContextType = {
        theme,
        setTheme,
        isDarkMode,
        language,
        setLanguage,
        dayStartTime,
        setDayStartTime,
        slotDuration,
        setSlotDuration,
        emailNotifications,
        setEmailNotifications,
        smsNotifications,
        setSmsNotifications,
        soundEnabled,
        setSoundEnabled,
        clinicName,
        setClinicName,
        clinicAddress,
        setClinicAddress,
        clinicPhone,
        setClinicPhone,
        twoFactorAuth,
        setTwoFactorAuth,
        autoLogout,
        setAutoLogout,
        automaticBackup,
        setAutomaticBackup,
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
}
