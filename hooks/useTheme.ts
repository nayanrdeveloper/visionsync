import { useContext } from 'react';

import { ThemeContext } from '../context/ThemeContext';

export function useTheme() {
    const { currentThemeColors } = useContext(ThemeContext);
    return currentThemeColors;
}

export function useThemeMode() {
    const { isDark } = useContext(ThemeContext);
    return isDark ? 'dark' : 'light';
}

export function useThemeContext() {
    return useContext(ThemeContext);
}
