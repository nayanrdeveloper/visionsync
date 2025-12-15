import { useEffect, useState } from 'react';

import {
    Alert,
    FlatList,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import JournalTutorialModal from '../../components/JournalTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

type JournalTab = 'gratitude' | 'scripting' | 'free';

interface JournalEntry {
    id: number;
    type: JournalTab;
    content: string;
    date: string;
}

export default function JournalScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [activeTab, setActiveTab] = useState<JournalTab>('gratitude');
    const [inputText, setInputText] = useState('');
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [loading, setLoading] = useState(true);

    // Tutorial
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        loadEntries();
    }, [activeTab]);

    const loadEntries = async () => {
        setLoading(true);
        const data = await Database.getJournalEntries(activeTab);
        setEntries(data as JournalEntry[]);
        setLoading(false);
    };

    const handleSave = async () => {
        if (!inputText.trim()) {
            Alert.alert('Empty Entry', 'Please write something first.');
            return;
        }

        try {
            await Database.addJournalEntry({
                type: activeTab,
                content: inputText.trim(),
            });
            setInputText('');
            Keyboard.dismiss();
            loadEntries(); // Refresh list
            Alert.alert('Saved', 'Your journal entry is safe. ✨');
        } catch (e) {
            console.error(e);
            Alert.alert('Error', 'Could not save entry.');
        }
    };

    const getPlaceholder = () => {
        switch (activeTab) {
            case 'gratitude':
                return 'I am grateful for...';
            case 'scripting':
                return 'It is Dec 2026 and I am...';
            case 'free':
                return "What's on your mind?";
        }
    };

    const renderEntry = ({ item }: { item: JournalEntry }) => (
        <View style={styles.entryCard}>
            <Text style={styles.entryDate}>
                {new Date(item.date).toLocaleDateString()} •{' '}
                {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Text style={styles.entryContent}>{item.content}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <View style={styles.header}>
                <View style={{ width: 32 }} />
                <Text style={styles.title}>Journal</Text>
                <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.helpButton}>
                    <Ionicons name="help-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                {(['gratitude', 'scripting', 'free'] as JournalTab[]).map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, isActive && styles.activeTab]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <View style={styles.contentContainer}>
                {/* Input Section */}
                <View style={styles.inputCard}>
                    <TextInput
                        style={styles.input}
                        placeholder={getPlaceholder()}
                        placeholderTextColor={theme.textSecondary}
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                        textAlignVertical="top"
                    />
                    <View style={styles.inputFooter}>
                        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                            <Text style={styles.saveButtonText}>Save Entry</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* List Section */}
                <Text style={styles.historyTitle}>Past Entries</Text>
                <FlatList
                    data={entries}
                    renderItem={renderEntry}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        !loading ? (
                            <Text style={styles.emptyText}>No entries yet. Start writing!</Text>
                        ) : null
                    }
                />
            </View>

            <JournalTutorialModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                mode={activeTab}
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
        },
        helpButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        tabsContainer: {
            flexDirection: 'row',
            paddingHorizontal: 20,
            marginBottom: 20,
        },
        tab: {
            marginRight: 15,
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderRadius: 20,
            backgroundColor: theme.surfaceColor || theme.background,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
        },
        activeTab: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        tabText: {
            color: theme.textSecondary,
            fontWeight: '600',
        },
        activeTabText: {
            color: theme.background,
        },
        contentContainer: {
            flex: 1,
            paddingHorizontal: 20,
        },
        inputCard: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 16,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        input: {
            color: theme.text,
            fontSize: 16,
            minHeight: 120,
            marginBottom: 10,
        },
        inputFooter: {
            alignItems: 'flex-end',
        },
        saveButton: {
            backgroundColor: theme.primary,
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 20,
        },
        saveButtonText: {
            color: theme.background,
            fontWeight: 'bold',
        },
        historyTitle: {
            color: theme.textSecondary,
            fontSize: 14,
            fontWeight: 'bold',
            marginBottom: 10,
            textTransform: 'uppercase',
        },
        listContent: {
            paddingBottom: 20,
        },
        entryCard: {
            backgroundColor: theme.surface,
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
            borderLeftWidth: 3,
            borderLeftColor: theme.primary + '80',
        },
        entryDate: {
            color: theme.textSecondary,
            fontSize: 12,
            marginBottom: 6,
        },
        entryContent: {
            color: theme.text,
            fontSize: 15,
            lineHeight: 22,
        },
        emptyText: {
            color: theme.textSecondary,
            fontStyle: 'italic',
            textAlign: 'center',
            marginTop: 20,
        },
    });
