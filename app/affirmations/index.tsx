import { useEffect, useState } from 'react';

import {
    Alert,
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import AffirmationTutorialModal from '../../components/AffirmationTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

// Define Categories
const CATEGORIES = ['All', 'Money', 'Health', 'Confidence', 'Love', 'Custom'];

// Seed Data for initial population (would typically go into DB on first run)
const SEED_AFFIRMATIONS = [
    { text: 'Money flows to me through meaningful work.', category: 'Money' },
    { text: 'I am a magnet for financial abundance.', category: 'Money' },
    { text: 'Every cell in my body vibrates with energy.', category: 'Health' },
    { text: 'I am worthy of love and respect.', category: 'Confidence' },
    { text: 'I radiate confidence and grace.', category: 'Confidence' },
];

interface Affirmation {
    id: number;
    text: string;
    category: string;
    audio_uri?: string;
}

export default function AffirmationStudio() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [activeCategory, setActiveCategory] = useState('All');
    const [affirmations, setAffirmations] = useState<Affirmation[]>([]);
    const [loading, setLoading] = useState(true);
    const [showTutorial, setShowTutorial] = useState(false);

    // Add Modal
    const [addModalVisible, setAddModalVisible] = useState(false);
    const [newText, setNewText] = useState('');
    const [newCategory, setNewCategory] = useState('Custom');

    // Recording State (Simulation for UI)
    const [isRecording, setIsRecording] = useState(false);
    const [recordingDuration, setRecordingDuration] = useState(0);

    useEffect(() => {
        loadAffirmations();
    }, [activeCategory]);

    const loadAffirmations = async () => {
        setLoading(true);
        let data = await Database.getAffirmations(activeCategory);

        // If DB is empty and we are looking at 'All' or specific categories, maybe show seed data?
        // For now, if DB returns empty, and we are in 'All', let's seed the DB for the user once.
        if (activeCategory === 'All' && (!data || data.length === 0)) {
            // Check if truly empty
            const all = await Database.getAffirmations('All');
            if (all.length === 0) {
                // Seed
                for (const seed of SEED_AFFIRMATIONS) {
                    await Database.addAffirmation(seed);
                }
                data = await Database.getAffirmations('All');
            }
        }

        setAffirmations(data as Affirmation[]);
        setLoading(false);
    };

    const handleAdd = async () => {
        if (!newText.trim()) {
            Alert.alert('Text Required', 'Please enter an affirmation.');
            return;
        }

        try {
            await Database.addAffirmation({
                text: newText.trim(),
                category: newCategory,
                is_custom: 1,
                // audio_uri: would be passed here if recorded
            });
            setNewText('');
            setAddModalVisible(false);
            setActiveCategory('Custom'); // Switch to custom to see it
            loadAffirmations();
        } catch (e) {
            Alert.alert('Error', 'Could not save.');
        }
    };

    const handleDelete = (id: number) => {
        Alert.alert('Delete?', 'Remove this affirmation?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteAffirmation(id);
                    loadAffirmations();
                },
            },
        ]);
    };

    const startRecording = () => {
        setIsRecording(true);
        // In a real app, we'd start expo-av recording here
        // Simulating duration tick
        const interval = setInterval(() => {
            setRecordingDuration((d) => d + 1);
        }, 1000);
        (startRecording as any).interval = interval;
    };

    const stopRecording = () => {
        setIsRecording(false);
        clearInterval((startRecording as any).interval);
        setRecordingDuration(0);
        Alert.alert('Voice Recorded', 'Audio saved (simulated).');
        // Here we would get the URI and save it to state to be added with handleAdd
    };

    const renderItem = ({ item }: { item: Affirmation }) => (
        <TouchableOpacity style={styles.card} onLongPress={() => handleDelete(item.id)}>
            <View style={styles.cardContent}>
                <Text style={styles.categoryTag}>{item.category}</Text>
                <Text style={styles.affirmationText}>"{item.text}"</Text>
            </View>
            <View style={styles.cardActions}>
                <TouchableOpacity
                    style={styles.playButton}
                    onPress={() => Alert.alert('Play', 'Playing affirmation...')}
                >
                    <Ionicons name="play" size={20} color={theme.background} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionIcon}>
                    <Ionicons name="mic-outline" size={20} color={theme.textSecondary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionIcon}>
                    <Ionicons name="heart-outline" size={20} color={theme.textSecondary} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Affirmation Studio</Text>
                <TouchableOpacity style={styles.helpButton} onPress={() => setShowTutorial(true)}>
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            {/* Categories */}
            <View style={styles.categoriesContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesScroll}
                >
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[
                                styles.categoryPill,
                                activeCategory === cat && styles.activeCategoryPill,
                            ]}
                            onPress={() => setActiveCategory(cat)}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    activeCategory === cat && styles.activeCategoryText,
                                ]}
                            >
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={affirmations}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No affirmations found.</Text>
                        <Text style={styles.emptySubtext}>
                            Add your own to start reprogramming.
                        </Text>
                    </View>
                }
            />

            <TouchableOpacity style={styles.fab} onPress={() => setAddModalVisible(true)}>
                <Ionicons name="add" size={32} color={theme.background} />
            </TouchableOpacity>

            {/* Add Modal */}
            <Modal visible={addModalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.addContent}>
                        <Text style={styles.modalTitle}>New Affirmation</Text>

                        <Text style={styles.label}>Affirmation Text</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="I am..."
                            placeholderTextColor={theme.textSecondary}
                            value={newText}
                            onChangeText={setNewText}
                            multiline
                        />

                        {/* STRENGTH METER */}
                        {newText.length > 0 && (
                            <View style={styles.strengthContainer}>
                                {(() => {
                                    const lower = newText.toLowerCase();
                                    let strength = 'Neutral';
                                    let color = theme.textSecondary;
                                    let icon = 'remove-circle';

                                    // Check Weak
                                    if (lower.match(/\b(try|might|hope|wish|should|maybe)\b/)) {
                                        strength = 'Weak';
                                        color = theme.error;
                                        icon = 'alert-circle';
                                    }
                                    // Check Neutral (overrides weak if it contains specific growth words, but usually "I am becoming" is better than "I hope")
                                    // Actually, let's strictly follow the user:
                                    // Weak words -> Weak
                                    // Neutral words -> Neutral
                                    // Strong words -> Strong

                                    // Priority: Weak > Neutral > Strong (if mixed, usually the weak word kills the vibe?)
                                    // Or Strong > Neutral > Weak?
                                    // User said: "I will try" -> Weak. "I am becoming" -> Neutral. "I am" -> Strong.
                                    else if (
                                        lower.match(
                                            /\b(becoming|learning|improving|starting|process)\b/,
                                        )
                                    ) {
                                        strength = 'Neutral';
                                        color = '#F59E0B'; // Orange/Amber
                                        icon = 'time';
                                    } else if (
                                        lower.match(
                                            /\b(i am|i have|i create|i choose|done|thank you)\b/,
                                        )
                                    ) {
                                        strength = 'Strong';
                                        color = theme.success;
                                        icon = 'checkmark-circle';
                                    }

                                    return (
                                        <View
                                            style={[
                                                styles.strengthBadge,
                                                { backgroundColor: color + '1A' },
                                            ]}
                                        >
                                            <Ionicons name={icon as any} size={16} color={color} />
                                            <Text style={[styles.strengthText, { color }]}>
                                                {strength}
                                            </Text>
                                        </View>
                                    );
                                })()}
                            </View>
                        )}

                        <Text style={styles.label}>Category</Text>
                        <View style={styles.categorySelect}>
                            {['Money', 'Health', 'Confidence', 'Love', 'Custom'].map((cat) => (
                                <TouchableOpacity
                                    key={cat}
                                    style={[
                                        styles.selectPill,
                                        newCategory === cat && styles.activeSelectPill,
                                    ]}
                                    onPress={() => setNewCategory(cat)}
                                >
                                    <Text
                                        style={[
                                            styles.selectText,
                                            newCategory === cat && styles.activeSelectText,
                                        ]}
                                    >
                                        {cat}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Voice Recorder UI */}
                        <Text style={styles.label}>Voice Record</Text>
                        <TouchableOpacity
                            style={[styles.recordButton, isRecording && styles.recordingButton]}
                            onPress={isRecording ? stopRecording : startRecording}
                        >
                            <Ionicons name={isRecording ? 'stop' : 'mic'} size={24} color="#FFF" />
                            <Text style={styles.recordButtonText}>
                                {isRecording
                                    ? `Recording... 00:0${recordingDuration}`
                                    : 'Tap to Record (Optional)'}
                            </Text>
                        </TouchableOpacity>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setAddModalVisible(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                                <Text style={styles.addText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <AffirmationTutorialModal
                visible={showTutorial}
                onClose={() => setShowTutorial(false)}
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
            borderBottomColor: theme.textSecondary + '0D',
        },
        backButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        helpButton: { padding: 8 },
        categoriesContainer: {
            paddingVertical: 15,
        },
        categoriesScroll: {
            paddingHorizontal: 20,
        },
        categoryPill: {
            paddingHorizontal: 20,
            paddingVertical: 8,
            borderRadius: 20,
            backgroundColor: theme.surface,
            marginRight: 10,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
        },
        activeCategoryPill: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        categoryText: {
            color: theme.textSecondary,
            fontWeight: '600',
        },
        activeCategoryText: {
            color: theme.background,
        },
        listContent: {
            padding: 20,
            paddingBottom: 100,
        },
        card: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            shadowColor: theme.text,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
        },
        cardContent: {
            flex: 1,
            marginRight: 10,
        },
        categoryTag: {
            color: theme.primary,
            fontSize: 12,
            fontWeight: 'bold',
            marginBottom: 4,
            textTransform: 'uppercase',
        },
        affirmationText: {
            color: theme.text,
            fontSize: 16,
            lineHeight: 24,
            fontStyle: 'italic',
        },
        cardActions: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },
        playButton: {
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        actionIcon: {
            padding: 4,
        },
        emptyContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 50,
        },
        emptyText: {
            color: theme.textSecondary,
            fontSize: 18,
            fontWeight: 'bold',
        },
        emptySubtext: {
            color: theme.textSecondary,
            marginTop: 8,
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
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 10,
        },
        // Modal
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            padding: 20,
        },
        addContent: {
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
            marginTop: 10,
        },
        input: {
            backgroundColor: theme.background,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 10,
            padding: 12,
            color: theme.text,
            maxHeight: 100,
        },
        categorySelect: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
        },
        selectPill: {
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
        },
        activeSelectPill: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        selectText: {
            color: theme.textSecondary,
            fontSize: 12,
        },
        activeSelectText: {
            color: theme.background,
        },
        recordButton: {
            backgroundColor: theme.error,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 15,
            borderRadius: 12,
            marginTop: 10,
        },
        recordingButton: {
            backgroundColor: theme.error + 'CC', // dim
        },
        recordButtonText: {
            color: '#FFF',
            fontWeight: 'bold',
            marginLeft: 10,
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
        strengthContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: -10,
            marginBottom: 15,
            justifyContent: 'flex-end',
        },
        strengthBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
            gap: 4,
        },
        strengthText: {
            fontSize: 12,
            fontWeight: 'bold',
        },
    });
