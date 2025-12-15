import { useEffect, useState } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

const SOFT_MESSAGES = [
    { text: 'Small aligned action is better than no action.', author: 'VisionSync' },
    { text: 'Your effort today matters.', author: 'VisionSync' },
    { text: 'Be gentle with yourself. You are growing.', author: 'VisionSync' },
    { text: 'Trust the timing of your life.', author: 'VisionSync' },
];

const STANDARD_QUOTE = {
    text: 'What you think, you become. What you feel, you attract. What you imagine, you create.',
    author: 'Buddha',
};

export default function DailyQuote() {
    const theme = useTheme();
    const styles = getStyles(theme);

    // Randomly select between standard quote or soft message for variety
    // In a real app, this might be based on mood or day
    const [quote, setQuote] = useState(STANDARD_QUOTE);

    useEffect(() => {
        const random = Math.random();
        if (random > 0.5) {
            const index = Math.floor(Math.random() * SOFT_MESSAGES.length);
            setQuote(SOFT_MESSAGES[index]);
        }
    }, []);

    return (
        <View style={styles.container}>
            <Ionicons
                name="chatbubble-ellipses-outline"
                size={24}
                color={theme.primary}
                style={styles.icon}
            />
            <Text style={styles.text}>"{quote.text}"</Text>
            {quote.author !== 'VisionSync' && <Text style={styles.author}>- {quote.author}</Text>}
        </View>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            padding: 20,
            marginHorizontal: 20,
            marginBottom: 20,
            backgroundColor: theme.secondary + '0D', // 5% opacity
            borderRadius: 16,
            borderLeftWidth: 4,
            borderLeftColor: theme.secondary,
            // Optional: add a light border for better visibility in light mode if needed
            borderWidth: 1,
            borderTopColor: theme.overlay, // just subtle
            borderRightColor: theme.overlay,
            borderBottomColor: theme.overlay,
        },
        icon: {
            opacity: 0.5,
            marginBottom: 8,
        },
        text: {
            color: theme.text,
            fontSize: 16,
            fontStyle: 'italic',
            lineHeight: 24,
        },
        author: {
            color: theme.textSecondary,
            fontSize: 14,
            marginTop: 10,
            textAlign: 'right',
        },
    });
