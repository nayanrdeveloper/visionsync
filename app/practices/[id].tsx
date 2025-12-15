import { useEffect, useState } from 'react';

import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function PracticeSession() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [practice, setPractice] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // Session State
    const [inputText, setInputText] = useState('');
    const [currentCount, setCurrentCount] = useState(0);
    const [targetCount, setTargetCount] = useState(0);
    const [sessionComplete, setSessionComplete] = useState(false);

    // 369 State
    const [stageName, setStageName] = useState(''); // Morning, Afternoon, Night

    useEffect(() => {
        loadPractice();
    }, [id]);

    const loadPractice = async () => {
        if (!id) return;
        const data = await Database.getDB().then((db) =>
            db.getFirstAsync('SELECT * FROM practices WHERE id = ?', Number(id)),
        );

        if (data) {
            setPractice(data);
            setupSession(data);
        }
        setLoading(false);
    };

    const setupSession = (data: any) => {
        const progress = JSON.parse(data.progress);

        if (data.type === '55x5') {
            setTargetCount(55);
            setCurrentCount(0);
        } else {
            // 369
            const stage = progress.stage || 0;
            if (stage === 0) {
                setTargetCount(3);
                setStageName('Morning');
            } else if (stage === 1) {
                setTargetCount(6);
                setStageName('Afternoon');
            } else {
                setTargetCount(9);
                setStageName('Night');
            }
            setCurrentCount(0);
        }
    };

    const handleSubmitLine = async () => {
        const cleanInput = inputText
            .trim()
            .toLowerCase()
            .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
        const cleanTarget = practice.affirmation
            .trim()
            .toLowerCase()
            .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');

        // Allow partial matching or leniency? Strict for now as it's a discipline tool.
        if (cleanInput !== cleanTarget) {
            Alert.alert('Focus!', 'Please type the affirmation exactly as written.');
            return;
        }

        const nextCount = currentCount + 1;
        setCurrentCount(nextCount);
        setInputText('');

        if (nextCount >= targetCount) {
            completeSession();
        }
    };

    const completeSession = async () => {
        setSessionComplete(true);

        const progress = JSON.parse(practice.progress);
        let newProgress = { ...progress };
        let newStatus = 'active';

        if (practice.type === '55x5') {
            const today = new Date().toISOString().split('T')[0];
            newProgress.logs.push(today);
            newProgress.day = newProgress.day + 1;

            if (newProgress.day > 5) {
                newStatus = 'completed';
                Alert.alert('Congratulations! 🏆', 'You have completed the 55×5 Challenge!');
            } else {
                Alert.alert(
                    'Day Complete! ✨',
                    `You have finished Day ${newProgress.day - 1}. Come back tomorrow.`,
                );
            }
        } else {
            // 369
            newProgress.stage = newProgress.stage + 1;
            if (newProgress.stage > 2) {
                newProgress.stage = 0;
                Alert.alert('Daily Cycle Complete 🌙', 'You have finished your 3-6-9 for today.');
            } else {
                const nextStep = newProgress.stage === 1 ? 'Afternoon' : 'Night';
                Alert.alert('Session Complete ✨', `Come back for your ${nextStep} session.`);
            }
        }

        await Database.updatePracticeProgress(practice.id, JSON.stringify(newProgress), newStatus);

        setTimeout(() => {
            router.back();
        }, 1500);
    };

    if (loading || !practice) return <View style={styles.container} />;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="close" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {practice.type === '55x5'
                        ? `Day ${JSON.parse(practice.progress).day}`
                        : stageName}{' '}
                    Session
                </Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    <Text style={styles.instruction}>Type your affirmation:</Text>

                    <View style={styles.affirmationCard}>
                        <Text style={styles.targetText}>"{practice.affirmation}"</Text>
                    </View>

                    <View style={styles.progressContainer}>
                        <Text style={styles.counterText}>
                            {currentCount} / {targetCount}
                        </Text>
                        <View style={styles.progressBarBg}>
                            <View
                                style={[
                                    styles.progressBarFill,
                                    { width: `${(currentCount / targetCount) * 100}%` },
                                ]}
                            />
                        </View>
                    </View>

                    {!sessionComplete ? (
                        <>
                            <TextInput
                                style={styles.input}
                                value={inputText}
                                onChangeText={setInputText}
                                placeholder="Type here..."
                                placeholderTextColor={theme.textSecondary}
                                autoCapitalize="sentences"
                                onSubmitEditing={handleSubmitLine}
                                blurOnSubmit={false}
                                returnKeyType="next"
                            />

                            <TouchableOpacity
                                style={styles.submitButton}
                                onPress={handleSubmitLine}
                            >
                                <Text style={styles.submitButtonText}>Enter</Text>
                            </TouchableOpacity>

                            <Text style={styles.hintText}>Type exact match to progress.</Text>
                        </>
                    ) : (
                        <View style={styles.completeContainer}>
                            <Ionicons name="checkmark-circle" size={80} color={theme.success} />
                            <Text style={styles.completeText}>Session Saved!</Text>
                        </View>
                    )}
                </ScrollView>
            </KeyboardAvoidingView>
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
        headerTitle: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        content: {
            padding: 24,
            alignItems: 'center',
        },
        instruction: {
            color: theme.textSecondary,
            fontSize: 16,
            marginBottom: 20,
        },
        affirmationCard: {
            backgroundColor: theme.surface,
            padding: 20,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: theme.primary + '4D',
            width: '100%',
            alignItems: 'center',
            marginBottom: 30,
        },
        targetText: {
            color: theme.primary,
            fontSize: 18,
            fontWeight: 'bold',
            textAlign: 'center',
            lineHeight: 26,
        },
        progressContainer: {
            width: '100%',
            marginBottom: 30,
        },
        counterText: {
            color: theme.text,
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 10,
        },
        progressBarBg: {
            height: 8,
            backgroundColor: theme.surface,
            borderRadius: 4,
            overflow: 'hidden',
        },
        progressBarFill: {
            height: '100%',
            backgroundColor: theme.success,
        },
        input: {
            width: '100%',
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 12,
            padding: 16,
            color: theme.text,
            fontSize: 16,
            marginBottom: 20,
        },
        submitButton: {
            backgroundColor: theme.primary,
            paddingHorizontal: 40,
            paddingVertical: 15,
            borderRadius: 30,
        },
        submitButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        hintText: {
            color: theme.textSecondary,
            fontSize: 12,
            marginTop: 20,
        },
        completeContainer: {
            alignItems: 'center',
            marginTop: 20,
        },
        completeText: {
            color: theme.success,
            fontSize: 24,
            fontWeight: 'bold',
            marginTop: 10,
        },
    });
