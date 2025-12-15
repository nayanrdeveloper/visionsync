import { useEffect, useState } from 'react';

import {
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import PracticeTutorialModal from '../../components/PracticeTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function PracticeListScreen() {
    const { type } = useLocalSearchParams(); // '55x5' or '369'
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const safeType = (type === '369' ? '369' : '55x5') as '55x5' | '369';
    const title = safeType === '55x5' ? '55×5 Tool' : '3-6-9 Tool';

    const [practices, setPractices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Create new
    const [createModalVisible, setCreateModalVisible] = useState(false);
    const [affirmation, setAffirmation] = useState('');

    // Tutorial
    const [tutorialVisible, setTutorialVisible] = useState(false);

    useEffect(() => {
        loadPractices();
    }, [safeType]);

    const loadPractices = async () => {
        setLoading(true);
        // We get all active, then filter in memory effectively (or add DB filter)
        // Since my DB method is `getPractices(status)`, I'll filter here for simplicity or update method.
        // Let's filter in JS for MVP as volume is low.
        const data = await Database.getPractices('active');
        const filtered = data.filter((p: any) => p.type === safeType);
        setPractices(filtered);
        setLoading(false);
    };

    const handleCreate = async () => {
        if (!affirmation.trim()) {
            Alert.alert('Required', 'Please enter an affirmation.');
            return;
        }

        try {
            await Database.addPractice({
                type: safeType,
                affirmation: affirmation.trim(),
            });
            setCreateModalVisible(false);
            setAffirmation('');
            loadPractices();
        } catch (e) {
            Alert.alert('Error', 'Could not start practice.');
        }
    };

    const confirmDelete = (id: number) => {
        Alert.alert('Delete', 'Stop this practice?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Stop',
                style: 'destructive',
                onPress: async () => {
                    await Database.deletePractice(id);
                    loadPractices();
                },
            },
        ]);
    };

    const getProgressDisplay = (item: any) => {
        try {
            const progress = JSON.parse(item.progress);
            if (item.type === '55x5') {
                return `Day ${progress.day} of 5`;
            } else {
                const map = ['Morning', 'Afternoon', 'Night'];
                return `${map[progress.stage] || 'Morning'} Session`;
            }
        } catch (e) {
            return 'In Progress';
        }
    };

    const renderItem = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.practiceCard}
            onPress={() => router.push({ pathname: '/practices/[id]', params: { id: item.id } })}
            onLongPress={() => confirmDelete(item.id)}
        >
            <View style={styles.practiceIcon}>
                <Text style={styles.practiceType}>{item.type}</Text>
            </View>
            <View style={styles.practiceInfo}>
                <Text style={styles.practiceAffirmation} numberOfLines={2}>
                    "{item.affirmation}"
                </Text>
                <Text style={styles.practiceProgress}>{getProgressDisplay(item)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>{title}</Text>
                <TouchableOpacity
                    onPress={() => setTutorialVisible(true)}
                    style={styles.backButton}
                >
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                {practices.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons
                            name={safeType === '55x5' ? 'list-outline' : 'infinite-outline'}
                            size={64}
                            color={theme.textSecondary + '4D'}
                        />
                        <Text style={styles.emptyTitle}>No Active {safeType}</Text>
                        <Text style={styles.emptyDesc}>
                            {safeType === '55x5'
                                ? 'Start a 5-day challenge to reprogram your mind.'
                                : 'Align with the universe 3 times a day.'}
                        </Text>
                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={() => setCreateModalVisible(true)}
                        >
                            <Text style={styles.startButtonText}>Start New {safeType}</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={practices}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={{ paddingBottom: 100 }}
                    />
                )}
            </View>

            {practices.length > 0 && (
                <TouchableOpacity style={styles.fab} onPress={() => setCreateModalVisible(true)}>
                    <Ionicons name="add" size={32} color={theme.background} />
                </TouchableOpacity>
            )}

            {/* Create Modal */}
            <Modal visible={createModalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>New {safeType}</Text>

                        <Text style={styles.label}>Manifestation Goal</Text>
                        <TextInput
                            style={styles.input}
                            placeholder={
                                safeType === '55x5'
                                    ? 'I am happy that...'
                                    : 'I receive abundance...'
                            }
                            placeholderTextColor={theme.textSecondary}
                            value={affirmation}
                            onChangeText={setAffirmation}
                            multiline
                        />
                        <Text style={styles.hint}>
                            {safeType === '55x5'
                                ? 'Write this line 55 times daily for 5 days.'
                                : 'Write this 3x Morning, 6x Noon, 9x Night.'}
                        </Text>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setCreateModalVisible(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.addButton} onPress={handleCreate}>
                                <Text style={styles.addText}>Start</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <PracticeTutorialModal
                visible={tutorialVisible}
                onClose={() => setTutorialVisible(false)}
                mode={safeType}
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
        practiceCard: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 16,
            marginBottom: 12,
            flexDirection: 'row',
            alignItems: 'center',
            borderLeftWidth: 4,
            borderLeftColor: theme.primary,
            shadowColor: theme.text,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
        },
        practiceIcon: {
            backgroundColor: theme.background,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            marginRight: 12,
        },
        practiceType: {
            color: theme.text,
            fontWeight: 'bold',
            fontSize: 12,
        },
        practiceInfo: {
            flex: 1,
        },
        practiceAffirmation: {
            color: theme.text,
            fontWeight: '500',
            marginBottom: 4,
        },
        practiceProgress: {
            color: theme.textSecondary,
            fontSize: 12,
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
        // Modal
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            padding: 20,
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 20,
        },
        modalTitle: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 20,
            textAlign: 'center',
        },
        label: {
            color: theme.textSecondary,
            marginBottom: 8,
            fontWeight: 'bold',
        },
        input: {
            backgroundColor: theme.background,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 10,
            padding: 12,
            color: theme.text,
            minHeight: 80,
            textAlignVertical: 'top',
        },
        hint: {
            color: theme.textSecondary,
            fontSize: 12,
            marginTop: 10,
            fontStyle: 'italic',
        },
        modalButtons: {
            flexDirection: 'row',
            marginTop: 20,
        },
        cancelButton: {
            flex: 1,
            padding: 15,
            alignItems: 'center',
        },
        addButton: {
            flex: 1,
            backgroundColor: theme.primary,
            padding: 15,
            borderRadius: 12,
            alignItems: 'center',
        },
        addText: {
            color: theme.background,
            fontWeight: 'bold',
        },
        cancelText: {
            color: theme.textSecondary,
            fontWeight: 'bold',
        },
    });
