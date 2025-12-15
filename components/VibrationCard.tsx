import { useState } from 'react';

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

export default function VibrationCard() {
    const theme = useTheme();
    const styles = getStyles(theme);
    const [score, setScore] = useState(0);

    const handlePress = (value: number) => {
        setScore(value);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Daily Vibration</Text>
                <View style={styles.scoreBadge}>
                    <Text style={styles.scoreText}>{score > 0 ? score : '-'}/10</Text>
                </View>
            </View>

            <Text style={styles.subtitle}>Rate your energy frequency today</Text>

            <View style={styles.scaleContainer}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                    const isSelected = score === num;
                    return (
                        <TouchableOpacity
                            key={num}
                            style={[
                                styles.numberBox,
                                isSelected && styles.selectedBox,
                                {
                                    borderColor: isSelected
                                        ? theme.primary
                                        : theme.textSecondary + '33',
                                },
                            ]}
                            onPress={() => handlePress(num)}
                        >
                            <Text style={[styles.numberText, isSelected && styles.selectedText]}>
                                {num}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 20,
            marginHorizontal: 20,
            marginVertical: 10,
            borderWidth: 1,
            borderColor: theme.textSecondary + '0D',
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 5,
        },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        subtitle: {
            color: theme.textSecondary,
            fontSize: 14,
            marginBottom: 15,
        },
        scoreBadge: {
            backgroundColor: theme.primary + '1A',
            paddingHorizontal: 12,
            paddingVertical: 4,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.primary,
        },
        scoreText: {
            color: theme.primary,
            fontWeight: 'bold',
        },
        scaleContainer: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
        },
        numberBox: {
            width: 30,
            height: 30,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 8,
            borderWidth: 1,
            backgroundColor: theme.background, // or transparent
        },
        selectedBox: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        numberText: {
            color: theme.textSecondary,
            fontSize: 12,
        },
        selectedText: {
            color: theme.background,
            fontWeight: 'bold',
        },
    });
