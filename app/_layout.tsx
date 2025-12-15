import { useEffect } from 'react';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ThemeProvider } from '../context/ThemeContext';
import { useThemeMode } from '../hooks/useTheme';
import { Database } from '../services/Database';

function RootLayoutNav() {
    const themeMode = useThemeMode();

    useEffect(() => {
        Database.init().catch((e) => console.error('DB Init Failed', e));
    }, []);

    return (
        <>
            <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
            <Stack screenOptions={{ headerShown: false }} />
        </>
    );
}

export default function RootLayout() {
    return (
        <ThemeProvider>
            <RootLayoutNav />
        </ThemeProvider>
    );
}
