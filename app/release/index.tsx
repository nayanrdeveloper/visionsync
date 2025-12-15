import { useEffect, useRef, useState } from 'react';

import {
    Animated,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import ReleaseTutorialModal from '@/components/ReleaseTutorialModal';

import { useTheme } from '../../hooks/useTheme';

const AFFIRMATIONS = [
    'I am safe. This feeling is passing.',
    'I release what I cannot control.',
    'All is well in my world.',
    'I am guided and protected.',
    'Peace is my natural state.',
    'My breath anchors me to the present.',
    'I let go and trust the flow.',
];

export default function ReleaseScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [text, setText] = useState('');
    const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState<'intro' | 'writing' | 'reframing'>('intro');
    const [showTutorial, setShowTutorial] = useState(false);

    // Animation for "burning" or releasing
    const fadeAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        let interval: any;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && mode === 'writing') {
            handleRelease();
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode]);

    const startSession = () => {
        setMode('writing');
        setIsActive(true);
    };

    const handleRelease = () => {
        setIsActive(false);
        Keyboard.dismiss();

        // "Release" animation
        Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: true,
        }).start(() => {
            setText(''); // Clear the text (symbolic release)
            setMode('reframing');
            fadeAnim.setValue(1); // Reset opacity for next view
        });
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const getRandomAffirmations = () => {
        const shuffled = [...AFFIRMATIONS].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 3);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Emotion Release</Text>
                <TouchableOpacity onPress={() => setShowTutorial(true)} style={styles.helpButton}>
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            {mode === 'intro' && (
                <View style={styles.introContainer}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="trash-bin-outline" size={60} color={theme.error} />
                    </View>
                    <Text style={styles.introTitle}>Vent Without Filter</Text>
                    <Text style={styles.introText}>
                        Write everything that is bothering you. Don't hold back.
                        {'\n\n'}This space is private and temporary.
                        {'\n\n'}You have 3 minutes.
                    </Text>
                    <TouchableOpacity style={styles.primaryButton} onPress={startSession}>
                        <Text style={styles.primaryButtonText}>Start Writing</Text>
                    </TouchableOpacity>
                </View>
            )}

            {mode === 'writing' && (
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <Animated.View style={[styles.writingContainer, { opacity: fadeAnim }]}>
                        <View style={styles.timerBadge}>
                            <Ionicons name="time-outline" size={16} color={theme.text} />
                            <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                        </View>

                        <TextInput
                            style={styles.input}
                            value={text}
                            onChangeText={setText}
                            placeholder="Pour it all out here..."
                            placeholderTextColor={theme.textSecondary}
                            multiline
                            textAlignVertical="top"
                            autoFocus
                        />

                        <TouchableOpacity style={styles.releaseButton} onPress={handleRelease}>
                            <Text style={styles.releaseButtonText}>Release & Let Go</Text>
                        </TouchableOpacity>
                    </Animated.View>
                </KeyboardAvoidingView>
            )}

            {mode === 'reframing' && (
                <View style={styles.reframingContainer}>
                    <View style={styles.successIcon}>
                        <Ionicons name="checkmark-circle" size={60} color={theme.success} />
                    </View>

                    <Text style={styles.reframeTitle}>Good. It is released.</Text>
                    <Text style={styles.reframeSubtitle}>Now, let's reframe and align.</Text>

                    <View style={styles.affirmationCard}>
                        {getRandomAffirmations().map((aff, index) => (
                            <View key={index} style={styles.affRow}>
                                <Ionicons name="rose-outline" size={20} color={theme.primary} />
                                <Text style={styles.affText}>{aff}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.suggestionBox}>
                        <Text style={styles.suggestionTitle}>Next Step:</Text>
                        <Text style={styles.suggestionText}>
                            Take 3 deep breaths, or go for a short walk. Change your state
                            physically.
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.primaryButton} onPress={() => router.back()}>
                        <Text style={styles.primaryButtonText}>I Feel Better</Text>
                    </TouchableOpacity>
                </View>
            )}

            <ReleaseTutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />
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
        helpButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        introContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 30,
        },
        iconCircle: {
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: theme.error + '1A',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 30,
        },
        introTitle: {
            fontSize: 24,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 16,
        },
        introText: {
            fontSize: 16,
            color: theme.textSecondary,
            textAlign: 'center',
            lineHeight: 24,
            marginBottom: 40,
        },
        writingContainer: {
            flex: 1,
            padding: 20,
        },
        timerBadge: {
            alignSelf: 'center',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            backgroundColor: theme.surface,
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 20,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
        },
        timerText: {
            fontSize: 16,
            fontWeight: 'bold',
            fontVariant: ['tabular-nums'],
            color: theme.text,
        },
        input: {
            flex: 1,
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 20,
            fontSize: 16,
            color: theme.text,
            lineHeight: 24,
            marginBottom: 20,
        },
        releaseButton: {
            backgroundColor: theme.error,
            paddingVertical: 16,
            borderRadius: 30,
            alignItems: 'center',
            shadowColor: theme.error,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 5,
        },
        releaseButtonText: {
            color: '#FFF',
            fontWeight: 'bold',
            fontSize: 16,
        },
        primaryButton: {
            backgroundColor: theme.primary,
            paddingVertical: 16,
            paddingHorizontal: 40,
            borderRadius: 30,
            alignItems: 'center',
            width: '100%',
        },
        primaryButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        reframingContainer: {
            flex: 1,
            padding: 30,
            alignItems: 'center',
            justifyContent: 'center',
        },
        successIcon: {
            marginBottom: 20,
        },
        reframeTitle: {
            fontSize: 22,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 8,
        },
        reframeSubtitle: {
            fontSize: 16,
            color: theme.textSecondary,
            marginBottom: 30,
        },
        affirmationCard: {
            backgroundColor: theme.surface,
            width: '100%',
            padding: 20,
            borderRadius: 20,
            marginBottom: 30,
            gap: 16,
        },
        affRow: {
            flexDirection: 'row',
            gap: 12,
            alignItems: 'center',
        },
        affText: {
            fontSize: 15,
            color: theme.text,
            flex: 1,
            lineHeight: 22,
        },
        suggestionBox: {
            backgroundColor: theme.primary + '1A',
            padding: 20,
            borderRadius: 16,
            width: '100%',
            marginBottom: 30,
            alignItems: 'center',
        },
        suggestionTitle: {
            color: theme.primary,
            fontWeight: 'bold',
            marginBottom: 6,
            textTransform: 'uppercase',
            fontSize: 12,
        },
        suggestionText: {
            color: theme.text,
            textAlign: 'center',
            fontSize: 14,
            lineHeight: 20,
        },
    });
