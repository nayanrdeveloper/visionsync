import React, { createContext, useEffect, useState } from 'react';

import { useColorScheme } from 'react-native';

import { Colors } from '../constants/Colors';
import { Storage, StorageKeys } from '../constants/Storage';

type ThemeMode = 'light' | 'dark' | 'system';

type ThemeContextType = {
    themeMode: ThemeMode;
    toggleTheme: () => void;
    currentThemeColors: typeof Colors.dark;
    isDark: boolean;
};

export const ThemeContext = createContext<ThemeContextType>({
    themeMode: 'system',
    toggleTheme: () => {},
    currentThemeColors: Colors.dark,
    isDark: true,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const systemScheme = useColorScheme();
    const [themeMode, setThemeMode] = useState<ThemeMode>('system');

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        const savedMode = await Storage.getItem(StorageKeys.THEME_MODE);
        if (
            savedMode &&
            (savedMode === 'light' || savedMode === 'dark' || savedMode === 'system')
        ) {
            setThemeMode(savedMode as ThemeMode);
        }
    };

    const toggleTheme = async () => {
        let newMode: ThemeMode = 'system';
        if (themeMode === 'system') {
            // If currently system, switch to opposite of current system
            newMode = systemScheme === 'dark' ? 'light' : 'dark';
        } else if (themeMode === 'dark') {
            newMode = 'light';
        } else {
            newMode = 'dark'; // loop back to dark, or could go back to system?
            // Let's keep it simple: System -> Light <-> Dark.
            // Or just a simple toggle ignoring system once set?
            // User request usually implies simple toggle.
            // Let's implement: If System(Dark) -> Light. If System(Light) -> Dark.
            // If Light -> Dark. If Dark -> Light.
        }

        // Let's stick to a simple toggle logic:
        // effective current -> opposite
        const effectiveIsDark =
            themeMode === 'dark' || (themeMode === 'system' && systemScheme === 'dark');

        newMode = effectiveIsDark ? 'light' : 'dark';

        setThemeMode(newMode);
        await Storage.setItem(StorageKeys.THEME_MODE, newMode);
    };

    const effectiveScheme = themeMode === 'system' ? systemScheme : themeMode;

    const isDark = effectiveScheme === 'dark';
    const currentThemeColors = isDark ? Colors.dark : Colors.light;

    return (
        <ThemeContext.Provider value={{ themeMode, toggleTheme, currentThemeColors, isDark }}>
            {children}
        </ThemeContext.Provider>
    );
}
