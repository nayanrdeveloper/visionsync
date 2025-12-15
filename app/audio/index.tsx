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

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import AudioTutorialModal from '../../components/AudioTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

// Seed if needed, but users should record their own.

const BACKGROUND_SOUNDS = [
    { id: 'none', name: 'Silence', icon: 'mic-off-outline' },
    { id: 'rain', name: 'Rain', icon: 'rainy-outline' },
    { id: 'theta', name: 'Theta Waves', icon: 'pulse-outline' },
    { id: 'forest', name: 'Forest', icon: 'leaf-outline' },
];

export default function AudioLabScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [recordings, setRecordings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tutorialVisible, setTutorialVisible] = useState(false);

    // Recording State
    const [recordModalVisible, setRecordModalVisible] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [recordingDuration, setRecordingDuration] = useState(0);
    const [recordingTitle, setRecordingTitle] = useState('');
    const [recordingTimer, setRecordingTimer] = useState<any | null>(null);
    const [selectedSound, setSelectedSound] = useState('none');

    // Playback State (Simulated)
    const [playingId, setPlayingId] = useState<number | null>(null);

    useEffect(() => {
        loadRecordings();
    }, []);

    const loadRecordings = async () => {
        setLoading(true);
        const data = await Database.getAudioRecordings();
        setRecordings(data);
        setLoading(false);
    };

    const toggleRecord = () => {
        if (isRecording) {
            // Stop
            if (recordingTimer) clearInterval(recordingTimer);
            setIsRecording(false);
            setRecordingTimer(null);
        } else {
            // Start
            setIsRecording(true);
            setRecordingDuration(0);
            const timer = setInterval(() => {
                setRecordingDuration((d) => d + 1);
            }, 1000);
            setRecordingTimer(timer);
        }
    };

    const saveRecording = async () => {
        if (!recordingTitle.trim()) {
            Alert.alert('Required', 'Please name your recording.');
            return;
        }
        if (recordingDuration === 0 && !isRecording) {
            // If user opened and clicked save without recording
            Alert.alert('Empty', 'Please record something first.');
            return;
        }
        if (isRecording) {
            toggleRecord(); // Force stop
        }

        try {
            await Database.addAudioRecording({
                title: recordingTitle.trim(),
                uri: 'simulated-audio-uri.mp3', // Placeholder
                duration: recordingDuration,
                // In a real app, we'd save selectedSound here too
            });
            setRecordModalVisible(false);
            setRecordingTitle('');
            setSelectedSound('none'); // Reset
            setRecordingDuration(0);
            loadRecordings();
        } catch (e) {
            Alert.alert('Error', 'Could not save recording.');
        }
    };

    const deleteRecording = (id: number) => {
        Alert.alert('Delete', 'Delete this recording?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteAudioRecording(id);
                    loadRecordings();
                },
            },
        ]);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const renderItem = ({ item }: { item: any }) => {
        const isPlaying = playingId === item.id;
        return (
            <TouchableOpacity
                style={styles.card}
                onLongPress={() => deleteRecording(item.id)}
                onPress={() => {
                    if (isPlaying) {
                        setPlayingId(null);
                        Alert.alert('Stopped', 'Playback stopped.');
                    } else {
                        setPlayingId(item.id);
                        Alert.alert('Playing', `Now playing: ${item.title}`);
                        // Simulate generic finish
                        setTimeout(() => setPlayingId(null), 3000);
                    }
                }}
            >
                <View style={styles.iconContainer}>
                    <Ionicons name={isPlaying ? 'pause' : 'play'} size={24} color={theme.primary} />
                </View>
                <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardDuration}>
                        {formatTime(item.duration)} •{' '}
                        {new Date(item.created_at).toLocaleDateString()}
                    </Text>
                </View>
                <Ionicons name="ellipsis-vertical" size={20} color={theme.textSecondary} />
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
                <Text style={styles.title}>Audio Lab</Text>
                <TouchableOpacity
                    onPress={() => setTutorialVisible(true)}
                    style={styles.backButton}
                >
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                {recordings.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="mic-outline" size={80} color={theme.textSecondary + '4D'} />
                        <Text style={styles.emptyTitle}>No Recordings Yet</Text>
                        <Text style={styles.emptyDesc}>
                            Record your affirmations in your own voice. The subconscious loves
                            familiarity.
                        </Text>
                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={() => setRecordModalVisible(true)}
                        >
                            <Text style={styles.startButtonText}>Create First Recording</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={recordings}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={{ paddingBottom: 100 }}
                    />
                )}
            </View>

            {recordings.length > 0 && (
                <TouchableOpacity style={styles.fab} onPress={() => setRecordModalVisible(true)}>
                    <Ionicons name="mic" size={32} color={theme.background} />
                </TouchableOpacity>
            )}

            {/* Record Modal */}
            <Modal visible={recordModalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.recordContent}>
                        <Text style={styles.recordTitle}>New Recording</Text>

                        <View style={styles.timerContainer}>
                            <Text style={styles.timerText}>{formatTime(recordingDuration)}</Text>
                            {isRecording && <View style={styles.recordingDot} />}
                        </View>

                        {/* Now Playing Indicator (if recording) */}
                        {isRecording && selectedSound !== 'none' && (
                            <View style={styles.nowPlayingContainer}>
                                <Ionicons name="musical-notes" size={16} color={theme.primary} />
                                <Text style={styles.nowPlayingText}>
                                    Background:{' '}
                                    {BACKGROUND_SOUNDS.find((s) => s.id === selectedSound)?.name}
                                </Text>
                            </View>
                        )}

                        <TouchableOpacity
                            style={[styles.recordBigButton, isRecording && styles.recordingActive]}
                            onPress={toggleRecord}
                        >
                            <Ionicons name={isRecording ? 'stop' : 'mic'} size={48} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.recordInstruction}>
                            {isRecording ? 'Tap to Stop' : 'Tap to Record'}
                        </Text>

                        {/* Sound Selector */}
                        <Text style={styles.label}>Background Sound</Text>
                        <View style={styles.soundSelector}>
                            <FlatList
                                horizontal
                                data={BACKGROUND_SOUNDS}
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={{ gap: 10 }}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        style={[
                                            styles.soundChip,
                                            selectedSound === item.id && {
                                                backgroundColor: theme.primary,
                                                borderColor: theme.primary,
                                            },
                                        ]}
                                        onPress={() => !isRecording && setSelectedSound(item.id)}
                                        disabled={isRecording}
                                    >
                                        <Ionicons
                                            name={item.icon as any}
                                            size={16}
                                            color={
                                                selectedSound === item.id
                                                    ? theme.background
                                                    : theme.textSecondary
                                            }
                                        />
                                        <Text
                                            style={[
                                                styles.soundChipText,
                                                selectedSound === item.id && {
                                                    color: theme.background,
                                                    fontWeight: 'bold',
                                                },
                                            ]}
                                        >
                                            {item.name}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>

                        <Text style={styles.label}>Title</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="My Affirmation..."
                            placeholderTextColor={theme.textSecondary}
                            value={recordingTitle}
                            onChangeText={setRecordingTitle}
                        />

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => {
                                    if (isRecording) toggleRecord();
                                    setRecordModalVisible(false);
                                    setSelectedSound('none');
                                }}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.saveButton} onPress={saveRecording}>
                                <Text style={styles.saveButtonText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            <AudioTutorialModal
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
            flexDirection: 'row',
            alignItems: 'center',
            shadowColor: theme.text,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
        },
        iconContainer: {
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: theme.primary + '1A',
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 16,
        },
        cardInfo: {
            flex: 1,
        },
        cardTitle: {
            color: theme.text,
            fontWeight: 'bold',
            fontSize: 16,
            marginBottom: 4,
        },
        cardDuration: {
            color: theme.textSecondary,
            fontSize: 12,
        },
        fab: {
            position: 'absolute',
            bottom: 30,
            right: 30,
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: theme.error,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 10,
        },
        // Modal
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'flex-end',
        },
        recordContent: {
            backgroundColor: theme.surface,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            padding: 30,
            alignItems: 'center',
        },
        recordTitle: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 20,
        },
        timerContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 10,
        },
        timerText: {
            color: theme.text,
            fontSize: 48,
            fontWeight: '200',
            fontVariant: ['tabular-nums'],
        },
        recordingDot: {
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: theme.error,
            marginLeft: 10,
        },
        nowPlayingContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            marginBottom: 20,
            backgroundColor: theme.primary + '1A',
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 12,
        },
        nowPlayingText: {
            color: theme.primary,
            fontSize: 12,
            fontWeight: '600',
        },
        recordBigButton: {
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: theme.error,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 10,
            shadowColor: theme.error,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.4,
            shadowRadius: 10,
            elevation: 5,
        },
        recordingActive: {
            backgroundColor: theme.error + 'CC', // dim
            transform: [{ scale: 1.1 }],
        },
        recordInstruction: {
            color: theme.textSecondary,
            marginBottom: 20,
        },
        soundSelector: {
            height: 40,
            marginBottom: 20,
            width: '100%',
        },
        soundChip: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            gap: 6,
        },
        soundChipText: {
            color: theme.textSecondary,
            fontSize: 12,
            fontWeight: '600',
        },
        label: {
            alignSelf: 'flex-start',
            color: theme.textSecondary,
            marginBottom: 8,
            fontWeight: 'bold',
            fontSize: 12,
            textTransform: 'uppercase',
        },
        input: {
            width: '100%',
            backgroundColor: theme.background,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 12,
            padding: 16,
            color: theme.text,
            marginBottom: 20,
        },
        modalButtons: {
            flexDirection: 'row',
            width: '100%',
            gap: 15,
        },
        cancelButton: {
            flex: 1,
            padding: 15,
            alignItems: 'center',
            backgroundColor: theme.background,
            borderRadius: 12,
        },
        saveButton: {
            flex: 1,
            padding: 15,
            alignItems: 'center',
            backgroundColor: theme.primary,
            borderRadius: 12,
        },
        cancelText: {
            color: theme.text,
            fontWeight: 'bold',
        },
        saveButtonText: {
            color: theme.background,
            fontWeight: 'bold',
        },
    });
