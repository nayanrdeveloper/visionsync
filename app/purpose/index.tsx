import { useEffect, useState } from 'react';

import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    Vibration,
    View,
} from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import PurposeTutorialModal from '@/components/PurposeTutorialModal';

import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function PurposeScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [isLocked, setIsLocked] = useState(true);
    const [whyText, setWhyText] = useState('');
    const [painText, setPainText] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showTutorial, setShowTutorial] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    // ... loadData, handleUnlock etc ...

    const loadData = async () => {
        try {
            const data = await Database.getPurpose();
            if (data) {
                setWhyText(data.why_text || '');
                setPainText(data.pain_text || '');
                if (!data.why_text && !data.pain_text) {
                    setIsLocked(false);
                    setIsEditing(true);
                    setShowTutorial(true); // Auto-show on first load if empty
                }
            } else {
                setIsLocked(false);
                setIsEditing(true);
                setShowTutorial(true);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    // ... rest of handlers ...

    const handleUnlock = () => {
        Vibration.vibrate(50); // Haptic feedback
        setIsLocked(false);
    };

    const handleSave = async () => {
        try {
            await Database.setPurpose({ why_text: whyText, pain_text: painText });
            setIsEditing(false);
            Vibration.vibrate(100);
        } catch (e) {
            console.error(e);
        }
    };

    const handleLock = () => {
        setIsLocked(true);
    };

    if (loading) return <View style={styles.container} />;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>My Core Purpose</Text>

                <View style={{ flexDirection: 'row', gap: 10 }}>
                    <TouchableOpacity onPress={() => setShowTutorial(true)}>
                        <Ionicons
                            name="information-circle-outline"
                            size={24}
                            color={theme.primary}
                        />
                    </TouchableOpacity>
                    {!isLocked && !isEditing && (
                        <TouchableOpacity onPress={() => setIsEditing(true)}>
                            <Ionicons name="create-outline" size={24} color={theme.primary} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {isLocked ? (
                <View style={styles.lockedContainer}>
                    <TouchableOpacity style={styles.lockButton} onPress={handleUnlock}>
                        <Ionicons name="lock-closed" size={48} color={theme.text} />
                    </TouchableOpacity>
                    <Text style={styles.lockedText}>Tap to access your Safe Space</Text>
                    <Text style={styles.lockedSubtext}>Private. Deep. Real.</Text>
                </View>
            ) : (
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <ScrollView contentContainerStyle={styles.content}>
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="flame" size={24} color="#FF9800" />
                                <Text style={styles.cardTitle}>My Burning Why</Text>
                            </View>
                            <Text style={styles.cardDesc}>
                                This is the life I demand for myself. This is who I am becoming.
                            </Text>

                            {isEditing ? (
                                <TextInput
                                    style={styles.input}
                                    value={whyText}
                                    onChangeText={setWhyText}
                                    placeholder="I want financial freedom because..."
                                    placeholderTextColor={theme.textSecondary}
                                    multiline
                                    textAlignVertical="top"
                                />
                            ) : (
                                <Text style={styles.displayText}>
                                    {whyText || 'No purpose defined yet.'}
                                </Text>
                            )}
                        </View>

                        <View style={styles.divider}>
                            <Ionicons name="arrow-down" size={20} color={theme.textSecondary} />
                        </View>

                        <View style={[styles.card, { borderColor: theme.error + '40' }]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="fitness" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    The Pain I Leave Behind
                                </Text>
                            </View>
                            <Text style={styles.cardDesc}>
                                This is what I refuse to tolerate anymore. This is my 'Never Again'.
                            </Text>

                            {isEditing ? (
                                <TextInput
                                    style={styles.input}
                                    value={painText}
                                    onChangeText={setPainText}
                                    placeholder="I refuse to feel small because..."
                                    placeholderTextColor={theme.textSecondary}
                                    multiline
                                    textAlignVertical="top"
                                />
                            ) : (
                                <Text style={styles.displayText}>
                                    {painText || 'No pain defined yet.'}
                                </Text>
                            )}
                        </View>

                        {isEditing && (
                            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                                <Text style={styles.saveButtonText}>Seal My Purpose</Text>
                            </TouchableOpacity>
                        )}

                        {!isEditing && (
                            <TouchableOpacity style={styles.lockActionButton} onPress={handleLock}>
                                <Ionicons
                                    name="lock-closed-outline"
                                    size={20}
                                    color={theme.textSecondary}
                                />
                                <Text style={styles.lockActionText}>Lock Safe Space</Text>
                            </TouchableOpacity>
                        )}

                        <View style={{ height: 40 }} />
                    </ScrollView>
                </KeyboardAvoidingView>
            )}

            <PurposeTutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />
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
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        lockedContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 40,
        },
        lockButton: {
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: theme.surface,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 24,
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 12,
            elevation: 8,
            borderWidth: 1,
            borderColor: theme.primary + '33',
        },
        lockedText: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 8,
            textAlign: 'center',
        },
        lockedSubtext: {
            color: theme.textSecondary,
            fontSize: 16,
        },
        content: {
            padding: 20,
        },
        card: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 24,
            marginBottom: 0,
            borderWidth: 1,
            borderColor: theme.success + '40',
        },
        cardHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            marginBottom: 12,
        },
        cardTitle: {
            fontSize: 20,
            fontWeight: 'bold',
            color: theme.text,
        },
        cardDesc: {
            color: theme.textSecondary,
            fontSize: 14,
            marginBottom: 20,
            lineHeight: 20,
        },
        input: {
            backgroundColor: theme.background,
            borderRadius: 12,
            padding: 16,
            color: theme.text,
            fontSize: 16,
            minHeight: 120,
            lineHeight: 24,
        },
        displayText: {
            color: theme.text,
            fontSize: 18,
            lineHeight: 28,
        },
        divider: {
            alignItems: 'center',
            marginVertical: 20,
        },
        saveButton: {
            backgroundColor: theme.primary,
            borderRadius: 30,
            paddingVertical: 18,
            alignItems: 'center',
            marginTop: 30,
        },
        saveButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
            letterSpacing: 1,
        },
        lockActionButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginTop: 30,
            padding: 12,
        },
        lockActionText: {
            color: theme.textSecondary,
            fontSize: 14,
        },
    });
