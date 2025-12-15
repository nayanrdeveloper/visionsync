import { useEffect, useState } from 'react';

import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import FocusTutorialModal from '../../components/FocusTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function FocusWheelListScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [wheels, setWheels] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tutorialVisible, setTutorialVisible] = useState(false);

    useEffect(() => {
        loadWheels();
    }, []);

    // Add listener for focus to reload
    // For now simple load on mount, but in real navigation we'd use useFocusEffect

    const loadWheels = async () => {
        setLoading(true);
        const data = await Database.getFocusWheels();
        setWheels(data);
        setLoading(false);
    };

    const deleteWheel = (id: number) => {
        Alert.alert('Delete', 'Remove this Focus Wheel?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteFocusWheel(id);
                    loadWheels();
                },
            },
        ]);
    };

    const renderItem = ({ item }: { item: any }) => {
        return (
            <TouchableOpacity
                style={styles.card}
                onLongPress={() => deleteWheel(item.id)}
                // In future: onPress -> view detail
            >
                <View style={styles.cardHeader}>
                    <Ionicons name="aperture-outline" size={24} color={theme.primary} />
                    <View style={styles.cardTexts}>
                        <Text style={styles.negativeText} numberOfLines={1}>
                            From: "{item.negative_thought}"
                        </Text>
                        <Text style={styles.positiveText} numberOfLines={1}>
                            To: "{item.positive_thought || item.positive_goal || 'Relief'}"
                        </Text>
                    </View>
                </View>
                <Text style={styles.dateText}>
                    {new Date(item.created_at).toLocaleDateString()}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Focus Wheels</Text>
                <TouchableOpacity
                    onPress={() => setTutorialVisible(true)}
                    style={styles.backButton}
                >
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                {wheels.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons
                            name="aperture-outline"
                            size={80}
                            color={theme.textSecondary + '4D'}
                        />
                        <Text style={styles.emptyTitle}>No Focus Wheels</Text>
                        <Text style={styles.emptyDesc}>
                            Shift your vibration from contrast to clarity. Start your first wheel.
                        </Text>
                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={() => router.push('/focus/create' as any)}
                        >
                            <Text style={styles.startButtonText}>Create New Wheel</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={wheels}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={{ paddingBottom: 100 }}
                    />
                )}
            </View>

            {wheels.length > 0 && (
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => router.push('/focus/create' as any)}
                >
                    <Ionicons name="add" size={32} color={theme.background} />
                </TouchableOpacity>
            )}

            <FocusTutorialModal
                visible={tutorialVisible}
                onClose={() => setTutorialVisible(false)}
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
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: 15,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '1A',
        },
        backButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        content: {
            flex: 1,
            padding: 20,
        },
        emptyContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: -50,
        },
        emptyTitle: {
            color: theme.text,
            fontSize: 22,
            fontWeight: 'bold',
            marginTop: 20,
        },
        emptyDesc: {
            color: theme.textSecondary,
            textAlign: 'center',
            marginTop: 10,
            maxWidth: 250,
        },
        startButton: {
            backgroundColor: theme.primary,
            paddingHorizontal: 30,
            paddingVertical: 15,
            borderRadius: 30,
            marginTop: 30,
        },
        startButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        card: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 16,
            marginBottom: 12,
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        cardHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
        },
        cardTexts: {
            marginLeft: 12,
            flex: 1,
        },
        negativeText: {
            color: theme.error,
            fontSize: 14,
            marginBottom: 2,
            fontWeight: '500',
        },
        positiveText: {
            color: theme.success,
            fontSize: 14,
            fontWeight: 'bold',
        },
        dateText: {
            color: theme.textSecondary,
            fontSize: 12,
            alignSelf: 'flex-end',
        },
        fab: {
            position: 'absolute',
            bottom: 30,
            right: 30,
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 10,
        },
    });
