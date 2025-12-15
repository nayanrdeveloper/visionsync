import { useEffect, useState } from 'react';

import {
    Alert,
    FlatList,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import GratitudeTutorialModal from '@/components/GratitudeTutorialModal';

import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function GratitudeScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [text, setText] = useState('');
    const [evidence, setEvidence] = useState('');
    const [isSmallWin, setIsSmallWin] = useState(false);
    const [entries, setEntries] = useState<any[]>([]);
    const [showTutorial, setShowTutorial] = useState(false);

    useEffect(() => {
        loadEntries();
    }, []);

    const loadEntries = async () => {
        const data = await Database.getGratitude();
        setEntries(data || []);
        if (!data || data.length === 0) {
            setShowTutorial(true);
        }
    };

    const handleSave = async () => {
        if (!text.trim()) return;

        try {
            await Database.addGratitude({
                text,
                evidence,
                is_small_win: isSmallWin,
            });
            setText('');
            setEvidence('');
            setIsSmallWin(false); // Reset to default? Or keep? Reset seems better.
            loadEntries();
            Alert.alert('Recorded', 'Gratitude expanded! ✨');
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Gratitude Journal</Text>
                <TouchableOpacity onPress={() => setShowTutorial(true)} style={styles.helpButton}>
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
                {/* Mode Toggle */}
                <View style={styles.modeRow}>
                    <Text style={styles.modeLabel}>Rough Day Mode?</Text>
                    <Switch
                        value={isSmallWin}
                        onValueChange={setIsSmallWin}
                        trackColor={{ true: theme.primary, false: theme.textSecondary + '33' }}
                        thumbColor={'#fff'}
                    />
                </View>

                {/* Main Prompt */}
                <Text style={styles.prompt}>
                    {isSmallWin
                        ? 'What worked today, even slightly?'
                        : 'What are you grateful for?'}
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder={isSmallWin ? 'e.g. delicious coffee...' : 'e.g. My health...'}
                    placeholderTextColor={theme.textSecondary}
                    value={text}
                    onChangeText={setText}
                />

                {/* Evidence Field */}
                <View style={styles.evidenceContainer}>
                    <Text style={styles.subPrompt}>Evidence / Why?</Text>
                    <TextInput
                        style={styles.evidenceInput}
                        placeholder={
                            isSmallWin
                                ? 'It gave me a moment of peace.'
                                : 'e.g. I walked 20 mins today without pain.'
                        }
                        placeholderTextColor={theme.textSecondary}
                        value={evidence}
                        onChangeText={setEvidence}
                    />
                </View>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveText}>Save Gratitude</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.listHeader}>
                <Text style={styles.listTitle}>Recent Blessings</Text>
            </View>

            <FlatList
                data={entries}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <View
                                style={[
                                    styles.badge,
                                    item.is_small_win && {
                                        backgroundColor: theme.textSecondary + '33',
                                    },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.badgeText,
                                        item.is_small_win && { color: theme.textSecondary },
                                    ]}
                                >
                                    {item.is_small_win ? 'Small Win 🌤️' : 'Gratitude ✨'}
                                </Text>
                            </View>
                            <Text style={styles.date}>
                                {new Date(item.created_at).toLocaleDateString()}
                            </Text>
                        </View>
                        <Text style={styles.entryText}>{item.text}</Text>
                        {item.evidence ? (
                            <View style={styles.evidenceBox}>
                                <Text style={styles.evidenceLabel}>Evidence:</Text>
                                <Text style={styles.evidenceText}>{item.evidence}</Text>
                            </View>
                        ) : null}
                    </View>
                )}
            />

            <GratitudeTutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />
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
        backButton: { padding: 4 },
        helpButton: { padding: 4 },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        inputContainer: {
            padding: 20,
            backgroundColor: theme.surface,
            margin: 20,
            borderRadius: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 5,
        },
        modeRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 15,
            paddingBottom: 10,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '1A',
        },
        modeLabel: {
            color: theme.textSecondary,
            fontWeight: '600',
        },
        prompt: {
            color: theme.primary,
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 10,
        },
        input: {
            backgroundColor: theme.background,
            borderRadius: 12,
            padding: 14,
            color: theme.text,
            fontSize: 16,
            marginBottom: 15,
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        evidenceContainer: {
            marginBottom: 15,
        },
        subPrompt: {
            color: theme.textSecondary,
            fontSize: 14,
            fontWeight: '600',
            marginBottom: 8,
        },
        evidenceInput: {
            backgroundColor: theme.background,
            borderRadius: 12,
            padding: 14,
            color: theme.text,
            fontSize: 14,
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        saveButton: {
            backgroundColor: theme.primary,
            borderRadius: 12,
            paddingVertical: 14,
            alignItems: 'center',
        },
        saveText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        listHeader: {
            paddingHorizontal: 20,
            marginBottom: 10,
        },
        listTitle: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        listContent: {
            paddingHorizontal: 20,
            paddingBottom: 20,
        },
        card: {
            backgroundColor: theme.surface,
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            borderLeftWidth: 4,
            borderLeftColor: theme.primary,
        },
        cardHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
        },
        badge: {
            backgroundColor: theme.primary + '20',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
        },
        badgeText: {
            color: theme.primary,
            fontSize: 10,
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        date: {
            color: theme.textSecondary,
            fontSize: 12,
        },
        entryText: {
            color: theme.text,
            fontSize: 16,
            fontWeight: '500',
            marginBottom: 8,
        },
        evidenceBox: {
            marginTop: 8,
            padding: 8,
            backgroundColor: theme.background,
            borderRadius: 8,
        },
        evidenceLabel: {
            color: theme.textSecondary,
            fontSize: 11,
            fontWeight: 'bold',
            marginBottom: 2,
        },
        evidenceText: {
            color: theme.textSecondary,
            fontSize: 13,
            fontStyle: 'italic',
        },
    });
