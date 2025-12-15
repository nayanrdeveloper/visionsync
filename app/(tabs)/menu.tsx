import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import MoonPhaseWidget from '../../components/MoonPhaseWidget';
import { useTheme } from '../../hooks/useTheme';

export default function MenuScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <Text style={styles.title}>Manifestation Tools</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <MoonPhaseWidget />

                <Text style={styles.subtitle}>Choose your method:</Text>

                {/* My Purpose - Safe Space */}
                <TouchableOpacity
                    style={[styles.card, { borderColor: theme.primary }]}
                    onPress={() => router.push('/purpose' as any)}
                >
                    <View style={[styles.iconContainer, { backgroundColor: theme.primary + '1A' }]}>
                        <Ionicons name="finger-print" size={32} color={theme.primary} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>My Core Purpose</Text>
                        <Text style={styles.cardDesc}>The Reason & The Pain. Your Safe Space.</Text>
                    </View>
                    <Ionicons name="lock-closed-outline" size={20} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Gratitude Journal */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => router.push('/gratitude' as any)}
                >
                    <View style={[styles.iconContainer, { backgroundColor: '#FFD700' + '20' }]}>
                        <Ionicons name="partly-sunny" size={32} color="#FFD700" />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Gratitude Journal</Text>
                        <Text style={styles.cardDesc}>Track blessings & small wins.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Affirmation Studio */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => router.push('/affirmations' as any)}
                >
                    <View style={[styles.iconContainer, { backgroundColor: theme.primary + '1A' }]}>
                        <Ionicons name="chatbubbles-outline" size={32} color={theme.primary} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Affirmation Studio</Text>
                        <Text style={styles.cardDesc}>
                            Reprogram with powerful "I Am" statements.
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* 55x5 Option */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() =>
                        router.push({ pathname: '/practices/list', params: { type: '55x5' } })
                    }
                >
                    <View style={[styles.iconContainer, { backgroundColor: theme.primary + '1A' }]}>
                        <Text style={[styles.iconText, { color: theme.primary }]}>55</Text>
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>55×5 Tool</Text>
                        <Text style={styles.cardDesc}>Reprogram subconscious. 5 Days.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* 369 Option */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() =>
                        router.push({ pathname: '/practices/list', params: { type: '369' } })
                    }
                >
                    <View
                        style={[styles.iconContainer, { backgroundColor: theme.secondary + '1A' }]}
                    >
                        <Text style={[styles.iconText, { color: theme.secondary }]}>369</Text>
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>3-6-9 Tool</Text>
                        <Text style={styles.cardDesc}>Divine numbers. 3x, 6x, 9x Daily.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Audio Lab Option */}
                <TouchableOpacity style={styles.card} onPress={() => router.push('/audio' as any)}>
                    <View style={[styles.iconContainer, { backgroundColor: theme.error + '1A' }]}>
                        <Ionicons name="mic-outline" size={32} color={theme.error} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Audio Lab</Text>
                        <Text style={styles.cardDesc}>Record. Replay. Reprogram.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Action Planner Option */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => router.push('/actions' as any)}
                >
                    <View style={[styles.iconContainer, { backgroundColor: theme.success + '1A' }]}>
                        <Ionicons name="flash-outline" size={32} color={theme.success} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Action Planner</Text>
                        <Text style={styles.cardDesc}>Inspired steps meant to be taken.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Focus Wheel Option */}
                <TouchableOpacity style={styles.card} onPress={() => router.push('/focus' as any)}>
                    <View style={[styles.iconContainer, { backgroundColor: theme.primary + '1A' }]}>
                        <Ionicons name="aperture-outline" size={32} color={theme.primary} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Focus Wheel</Text>
                        <Text style={styles.cardDesc}>
                            Shift vibration from negative to positive.
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Magic Check Option */}
                <TouchableOpacity style={styles.card} onPress={() => router.push('/checks' as any)}>
                    <View style={[styles.iconContainer, { backgroundColor: theme.success + '1A' }]}>
                        <Ionicons name="cash-outline" size={32} color={theme.success} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Magic Check</Text>
                        <Text style={styles.cardDesc}>Bank of the Universe. Visualize Wealth.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* 17s Timer Option */}
                <TouchableOpacity style={styles.card} onPress={() => router.push('/timer' as any)}>
                    <View
                        style={[styles.iconContainer, { backgroundColor: theme.secondary + '1A' }]}
                    >
                        <Ionicons name="hourglass-outline" size={32} color={theme.secondary} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>17s Timer</Text>
                        <Text style={styles.cardDesc}>Hold pure thought. Ignite momentum.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Emotion Release Tool */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => router.push('/release' as any)}
                >
                    <View style={[styles.iconContainer, { backgroundColor: theme.error + '1A' }]}>
                        <Ionicons name="trash-outline" size={32} color={theme.error} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Emotion Release</Text>
                        <Text style={styles.cardDesc}>Vent safely. Clear space. Reframe.</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={24} color={theme.textSecondary} />
                </TouchableOpacity>

                {/* Coming Soon: Meditation */}
                <View style={[styles.card, { opacity: 0.5 }]}>
                    <View
                        style={[
                            styles.iconContainer,
                            { backgroundColor: theme.textSecondary + '1A' },
                        ]}
                    >
                        <Ionicons name="leaf-outline" size={32} color={theme.textSecondary} />
                    </View>
                    <View style={styles.cardInfo}>
                        <Text style={styles.cardTitle}>Meditation</Text>
                        <Text style={styles.cardDesc}>Coming Soon.</Text>
                    </View>
                </View>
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
            padding: 20,
            paddingBottom: 10,
        },
        title: {
            color: theme.text,
            fontSize: 24,
            fontWeight: 'bold',
        },
        subtitle: {
            color: theme.textSecondary,
            fontSize: 16,
            marginBottom: 20,
        },
        content: {
            padding: 20,
        },
        card: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 20,
            marginBottom: 20,
            flexDirection: 'row',
            alignItems: 'center',
            shadowColor: theme.text,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        iconContainer: {
            width: 60,
            height: 60,
            borderRadius: 30,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 20,
        },
        iconText: {
            fontSize: 20,
            fontWeight: '900',
        },
        cardInfo: {
            flex: 1,
        },
        cardTitle: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 4,
        },
        cardDesc: {
            color: theme.textSecondary,
            fontSize: 14,
        },
    });
