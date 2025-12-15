import { useEffect, useState } from 'react';

import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import Heatmap from '../../components/Heatmap';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function History() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);
    const [history, setHistory] = useState<any[]>([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const data = await Database.getHistory();
            setHistory(data);
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />
            {/* handled by root layout */}

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>History & Insights</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Heatmap data={history} />

                <View style={styles.insightsCard}>
                    <Text style={styles.cardTitle}>Weekly Summary</Text>
                    <View style={styles.insightRow}>
                        <Ionicons name="sunny" size={20} color={theme.primary} />
                        <Text style={styles.insightText}>Keep your vibration high!</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Past Entries</Text>

                {history.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.logItem}
                        onPress={() =>
                            router.push({ pathname: '/ftba/[id]', params: { id: item.id } } as any)
                        }
                    >
                        <View style={styles.logHeader}>
                            <Text style={styles.date}>
                                {new Date(item.date).toLocaleDateString()}
                            </Text>
                            <Text style={styles.emotion}>{item.feel_emotion}</Text>
                        </View>
                        <Text style={styles.logText} numberOfLines={1}>
                            💖 Feel: {item.feel_text}
                        </Text>
                        <Text style={styles.logText} numberOfLines={1}>
                            🧠 Think: {item.think}
                        </Text>
                        <Text style={styles.logText} numberOfLines={1}>
                            ✨ Believe: {item.believe}
                        </Text>
                        <Text style={styles.logText} numberOfLines={1}>
                            ⚡ Act: {item.act}
                        </Text>
                    </TouchableOpacity>
                ))}

                {history.length === 0 && (
                    <Text style={styles.emptyText}>No entries yet. Start manifesting!</Text>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: 15,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '0D',
        },
        backButton: {
            padding: 8,
        },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        content: {
            padding: 20,
        },
        insightsCard: {
            backgroundColor: theme.secondary + '1A', // opacity
            padding: 16,
            borderRadius: 16,
            marginBottom: 24,
            borderLeftWidth: 4,
            borderLeftColor: theme.secondary,
        },
        cardTitle: {
            color: theme.secondary,
            fontWeight: 'bold',
            marginBottom: 8,
        },
        insightRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        insightText: {
            color: theme.text,
            marginLeft: 8,
        },
        sectionTitle: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 16,
        },
        logItem: {
            backgroundColor: theme.surface,
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
        },
        logHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
        },
        date: {
            color: theme.textSecondary,
            fontSize: 12,
        },
        emotion: {
            color: theme.text,
            fontWeight: 'bold',
        },
        logText: {
            color: theme.text,
            fontSize: 14,
        },
        emptyText: {
            color: theme.textSecondary,
            textAlign: 'center',
            marginTop: 40,
            fontStyle: 'italic',
        },
    });
