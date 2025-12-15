import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type ConfidenceWidgetProps = {
    streak: number;
    completedToday: boolean;
    onPress: () => void;
};

export default function ConfidenceWidget({
    streak,
    completedToday,
    onPress,
}: ConfidenceWidgetProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <View style={styles.leftContent}>
                <View
                    style={[
                        styles.iconBox,
                        {
                            backgroundColor: completedToday
                                ? theme.success + '20'
                                : theme.textSecondary + '1A',
                        },
                    ]}
                >
                    <Ionicons
                        name={completedToday ? 'trophy' : 'shield-checkmark-outline'}
                        size={24}
                        color={completedToday ? theme.success : theme.textSecondary}
                    />
                </View>
                <View>
                    <Text style={styles.title}>Confidence Builder</Text>
                    <Text style={styles.subtitle}>
                        {completedToday ? 'Daily wins recorded!' : 'Log your daily win'}
                    </Text>
                </View>
            </View>

            <View
                style={[
                    styles.streakBadge,
                    streak === 0 && { backgroundColor: theme.primary + '1A' },
                ]}
            >
                <Ionicons
                    name={streak > 0 ? 'flame' : 'leaf'}
                    size={16}
                    color={streak > 0 ? '#FF9800' : theme.primary}
                />
                <Text style={[styles.streakText, streak === 0 && { color: theme.primary }]}>
                    {streak > 0 ? `${streak} Day Streak` : 'Welcome Back'}
                </Text>
            </View>
        </TouchableOpacity>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 16,
            marginBottom: 20,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
            shadowColor: theme.text,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
        },
        leftContent: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },
        iconBox: {
            width: 44,
            height: 44,
            borderRadius: 22,
            justifyContent: 'center',
            alignItems: 'center',
        },
        title: {
            fontSize: 16,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 2,
        },
        subtitle: {
            fontSize: 12,
            color: theme.textSecondary,
        },
        streakBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#FF98001A',
            paddingHorizontal: 10,
            paddingVertical: 5,
            borderRadius: 12,
            gap: 4,
        },
        streakText: {
            color: '#FF9800',
            fontWeight: 'bold',
            fontSize: 12,
        },
    });
