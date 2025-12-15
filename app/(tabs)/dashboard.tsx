import { useCallback, useEffect, useState } from 'react';

import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import AppWalkthroughModal from '../../components/AppWalkthroughModal';
import ConfidenceModal from '../../components/ConfidenceModal';
import ConfidenceWidget from '../../components/ConfidenceWidget';
import DailyQuote from '../../components/DailyQuote';
import MoonPhaseWidget from '../../components/MoonPhaseWidget';
import RitualCheckbox from '../../components/RitualCheckbox';
import VibrationCard from '../../components/VibrationCard';
import { Storage, StorageKeys } from '../../constants/Storage';
import { useTheme, useThemeContext } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function Dashboard() {
    const router = useRouter();
    const theme = useTheme();
    const { toggleTheme, isDark } = useThemeContext();
    const styles = getStyles(theme);

    const [showTutorial, setShowTutorial] = useState(false);
    const [userName, setUserName] = useState('Manifestor');
    const [refreshing, setRefreshing] = useState(false);

    // Confidence State
    const [confidenceStreak, setConfidenceStreak] = useState(0);
    const [confidenceEntry, setConfidenceEntry] = useState<any>(null);
    const [confidenceModalVisible, setConfidenceModalVisible] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        await loadUserData();
        await loadConfidenceData();
    };

    const loadUserData = async () => {
        const name = await Storage.getItem(StorageKeys.USER_NAME);
        if (name) {
            setUserName(name);
        }
    };

    const loadConfidenceData = async () => {
        try {
            const streak = await Database.getConfidenceStreak();
            const entry = await Database.getTodaysConfidenceEntry();
            setConfidenceStreak(streak);
            setConfidenceEntry(entry);
        } catch (e) {
            console.error('Failed to load confidence data', e);
        }
    };

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    }, []);

    const handleSaveConfidence = async (content: string, prompt: string) => {
        try {
            await Database.addConfidenceEntry({ content, prompt });
            await loadConfidenceData(); // Refresh to update streak and widget state
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Good Morning,</Text>
                        <Text style={styles.username}>{userName} ✨</Text>
                    </View>
                    <View style={styles.headerRight}>
                        <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
                            <Ionicons
                                name={isDark ? 'sunny-outline' : 'moon-outline'}
                                size={24}
                                color={theme.textSecondary}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setShowTutorial(true)}
                            style={styles.iconButton}
                        >
                            <Ionicons
                                name="help-circle-outline"
                                size={24}
                                color={theme.textSecondary}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Quote */}
                <DailyQuote />

                {/* Moon Phase - Moved here based on user interactions often wanting it prominent */}
                <MoonPhaseWidget />

                {/* Confidence Widget */}
                <ConfidenceWidget
                    streak={confidenceStreak}
                    completedToday={!!confidenceEntry}
                    onPress={() => setConfidenceModalVisible(true)}
                />

                {/* Vibration Tracker */}
                <VibrationCard />

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    {/* Low Energy Mode Logic */}
                    {confidenceEntry?.mood_intensity !== undefined &&
                    confidenceEntry?.mood_intensity <= 3 ? (
                        <View style={styles.lowEnergyBanner}>
                            <Ionicons name="leaf" size={20} color={theme.primary} />
                            <Text style={styles.lowEnergyText}>
                                Taking it slow today. Focus on you.
                            </Text>
                        </View>
                    ) : null}

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.actionRow}
                    >
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => router.push('/ftba' as any)}
                        >
                            <View
                                style={[
                                    styles.actionIcon,
                                    {
                                        backgroundColor: theme.primary + '33',
                                        borderColor: theme.surface,
                                    },
                                ]}
                            >
                                <Ionicons name="add" size={24} color={theme.secondary} />
                            </View>
                            <Text style={styles.actionText}>New FTBA</Text>
                        </TouchableOpacity>

                        {/* Hide Goals/Actions if mood is low (<=3) */}
                        {(!confidenceEntry?.mood_intensity ||
                            confidenceEntry?.mood_intensity > 3) && (
                            <>
                                <TouchableOpacity
                                    style={styles.actionButton}
                                    onPress={() => router.push('/goals' as any)}
                                >
                                    <View
                                        style={[
                                            styles.actionIcon,
                                            {
                                                backgroundColor: theme.success + '33',
                                                borderColor: theme.surface,
                                            },
                                        ]}
                                    >
                                        <Ionicons
                                            name="flag-outline"
                                            size={24}
                                            color={theme.success}
                                        />
                                    </View>
                                    <Text style={styles.actionText}>Goals</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.actionButton}
                                    onPress={() => router.push('/actions' as any)}
                                >
                                    <View
                                        style={[
                                            styles.actionIcon,
                                            {
                                                backgroundColor: theme.success + '33',
                                                borderColor: theme.surface,
                                            },
                                        ]}
                                    >
                                        <Ionicons
                                            name="flash-outline"
                                            size={24}
                                            color={theme.success}
                                        />
                                    </View>
                                    <Text style={styles.actionText}>Actions</Text>
                                </TouchableOpacity>
                            </>
                        )}

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => router.push('/journal' as any)}
                        >
                            <View
                                style={[
                                    styles.actionIcon,
                                    {
                                        backgroundColor: theme.primary + '33',
                                        borderColor: theme.surface,
                                    },
                                ]}
                            >
                                <Ionicons name="book-outline" size={24} color={theme.primary} />
                            </View>
                            <Text style={styles.actionText}>Journal</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => router.push('/affirmations' as any)}
                        >
                            <View
                                style={[
                                    styles.actionIcon,
                                    {
                                        backgroundColor: theme.secondary + '33',
                                        borderColor: theme.surface,
                                    },
                                ]}
                            >
                                <Ionicons name="mic-outline" size={24} color={theme.secondary} />
                            </View>
                            <Text style={styles.actionText}>Affirmations</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => router.push('/release' as any)}
                        >
                            <View
                                style={[
                                    styles.actionIcon,
                                    {
                                        backgroundColor: theme.error + '33',
                                        borderColor: theme.surface,
                                    },
                                ]}
                            >
                                <Ionicons name="trash-outline" size={24} color={theme.error} />
                            </View>
                            <Text style={styles.actionText}>Release</Text>
                        </TouchableOpacity>

                        {/* Show Practices only if mood is okay */}
                        {(!confidenceEntry?.mood_intensity ||
                            confidenceEntry?.mood_intensity > 3) && (
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => router.push('/practices' as any)}
                            >
                                <View
                                    style={[
                                        styles.actionIcon,
                                        {
                                            backgroundColor: theme.primary + '33',
                                            borderColor: theme.surface,
                                        },
                                    ]}
                                >
                                    <Ionicons
                                        name="infinite-outline"
                                        size={24}
                                        color={theme.primary}
                                    />
                                </View>
                                <Text style={styles.actionText}>Practices</Text>
                            </TouchableOpacity>
                        )}
                    </ScrollView>
                </View>

                {/* Daily Rituals */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Daily Rituals</Text>
                    <Text style={styles.sectionSubtitle}>Consistency creates reality.</Text>

                    <RitualCheckbox title="FTBA Check-in" icon="infinite-outline" />
                    <RitualCheckbox title="5 Gratitudes" icon="heart-outline" />
                    <RitualCheckbox title="Visualization" icon="eye-outline" />
                    <RitualCheckbox title="Affirmations" icon="mic-outline" />
                    <RitualCheckbox title="Meditation" icon="leaf-outline" />
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* App Walkthrough Modal */}
            <AppWalkthroughModal visible={showTutorial} onClose={() => setShowTutorial(false)} />

            {/* Confidence Modal */}
            <ConfidenceModal
                visible={confidenceModalVisible}
                onClose={() => setConfidenceModalVisible(false)}
                onSave={handleSaveConfidence}
                existingEntry={confidenceEntry}
            />
        </SafeAreaView>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
        },
        scrollContent: {
            paddingBottom: 20,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingVertical: 20,
        },
        greeting: {
            color: theme.textSecondary,
            fontSize: 16,
        },
        username: {
            color: theme.text,
            fontSize: 24,
            fontWeight: 'bold',
        },
        headerRight: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },
        iconButton: {
            padding: 4,
        },
        section: {
            paddingHorizontal: 20,
            marginBottom: 25,
        },
        sectionTitle: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 5,
        },
        sectionSubtitle: {
            color: theme.textSecondary,
            fontSize: 14,
            marginBottom: 15,
        },
        actionRow: {
            flexDirection: 'row',
            paddingHorizontal: 0,
        },
        actionButton: {
            alignItems: 'center',
            marginRight: 20,
            width: 70,
        },
        actionIcon: {
            width: 56,
            height: 56,
            borderRadius: 28,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 8,
            borderWidth: 1,
        },
        actionText: {
            color: theme.text,
            fontSize: 12,
            fontWeight: '500',
        },
        modalOverlay: {
            flex: 1,
            backgroundColor: theme.overlay,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 24,
            width: '100%',
            borderWidth: 1,
            borderColor: theme.primary,
        },
        modalTitle: {
            color: theme.primary,
            fontSize: 22,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 20,
        },
        tutorialItem: {
            flexDirection: 'row',
            marginBottom: 20,
        },
        tutorialHeading: {
            color: theme.text,
            fontWeight: 'bold',
            fontSize: 16,
            marginBottom: 4,
        },
        tutorialText: {
            color: theme.textSecondary,
            fontSize: 14,
            lineHeight: 20,
        },
        closeButton: {
            backgroundColor: theme.primary,
            padding: 16,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 10,
        },
        closeButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        lowEnergyBanner: {
            backgroundColor: theme.primary + '1A',
            flexDirection: 'row',
            alignItems: 'center',
            padding: 12,
            borderRadius: 12,
            marginBottom: 15,
            gap: 10,
        },
        lowEnergyText: {
            color: theme.primary,
            fontSize: 14,
            fontWeight: '500',
        },
    });
