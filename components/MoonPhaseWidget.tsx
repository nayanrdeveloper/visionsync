import { useState } from 'react';

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';
import { getMoonPhase } from '../utils/moonPhase';
import MoonRitualModal from './MoonRitualModal';

export default function MoonPhaseWidget() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);
    const { phase, icon, ritual, description } = getMoonPhase();
    const [modalVisible, setModalVisible] = useState(false);

    const handleAction = () => {
        setModalVisible(false);
        // Map rituals to routes
        switch (ritual) {
            case 'Set Intentions': // New Moon
                router.push('/goals' as any);
                break;
            case 'Visualize': // Waxing Crescent
                router.push('/vision' as any);
                break;
            case 'Take Action': // First Quarter
                router.push('/actions' as any);
                break;
            case 'Trust': // Waxing Gibbous
                router.push('/affirmations' as any);
                break;
            case 'Release': // Full Moon
                router.push({ pathname: '/journal', params: { type: 'free' } });
                break;
            case 'Receive': // Waning Gibbous
                router.push({ pathname: '/journal', params: { type: 'gratitude' } });
                break;
            case 'Evaluate': // Last Quarter
                router.push({ pathname: '/journal', params: { type: 'scripting' } });
                break;
            case 'Rest': // Waning Crescent
            default:
                // Just stay here or maybe go to Meditation later
                break;
        }
    };

    return (
        <>
            <TouchableOpacity
                style={styles.container}
                onPress={() => setModalVisible(true)}
                activeOpacity={0.8}
            >
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Cosmic Alignment</Text>
                    <Ionicons name="planet-outline" size={16} color={theme.primary} />
                </View>

                <View style={styles.content}>
                    <Text style={styles.moonIcon}>{icon}</Text>
                    <View style={styles.infoContainer}>
                        <Text style={styles.phaseTitle}>{phase}</Text>
                        <Text style={styles.ritualText}>
                            Ritual: <Text style={styles.ritualHighlight}>{ritual}</Text>
                        </Text>
                        <Text style={styles.descriptionText} numberOfLines={2}>
                            {description}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>

            <MoonRitualModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                phase={phase}
                icon={icon}
                ritual={ritual}
                description={description}
            />
        </>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 16,
            marginBottom: 20,
            marginHorizontal: 0, // In case parent has padding
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
        },
        headerTitle: {
            fontSize: 12,
            fontWeight: 'bold',
            color: theme.textSecondary,
            textTransform: 'uppercase',
            letterSpacing: 1,
        },
        content: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        moonIcon: {
            fontSize: 42,
            marginRight: 16,
        },
        infoContainer: {
            flex: 1,
        },
        phaseTitle: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 4,
        },
        ritualText: {
            color: theme.text,
            fontSize: 14,
            marginBottom: 4,
        },
        ritualHighlight: {
            color: theme.primary,
            fontWeight: 'bold',
        },
        descriptionText: {
            color: theme.textSecondary,
            fontSize: 12,
            lineHeight: 16,
        },
    });
