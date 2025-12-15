import { useEffect, useRef, useState } from 'react';

import {
    Animated,
    Easing,
    StyleSheet,
    Text,
    TouchableOpacity,
    Vibration,
    View,
} from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import TimerTutorialModal from '../../components/TimerTutorialModal';
import { useTheme } from '../../hooks/useTheme';

const LEVELS = [
    { seconds: 17, label: 'Ignition' },
    { seconds: 34, label: 'Momentum' },
    { seconds: 51, label: 'Alignment' },
    { seconds: 68, label: 'Manifestation' },
];

export default function TimerScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [isActive, setIsActive] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [level, setLevel] = useState(0); // 0 to 3
    const [tutorialVisible, setTutorialVisible] = useState(false);

    // Animation Refs
    const scaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        let interval: any;

        if (isActive) {
            // Start Breathing Animation
            startBreathing();

            interval = setInterval(() => {
                setSeconds((prev) => {
                    const next = prev + 1;
                    checkLevel(next);
                    return next;
                });
            }, 1000);
        } else {
            stopBreathing();
        }

        return () => clearInterval(interval);
    }, [isActive]);

    const startBreathing = () => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.2,
                    duration: 4000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 4000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ]),
        ).start();
    };

    const stopBreathing = () => {
        scaleAnim.stopAnimation();
        Animated.spring(scaleAnim, {
            toValue: 1,
            useNativeDriver: true,
        }).start();
    };

    const checkLevel = (currentSeconds: number) => {
        // Find current level
        const currentLevelIdx = LEVELS.findIndex((l) => l.seconds === currentSeconds);
        if (currentLevelIdx !== -1) {
            // Level Reached!
            Vibration.vibrate(500);
            setLevel(currentLevelIdx + 1); // Move to next bracket visually

            if (currentSeconds === 68) {
                // Completed
                setIsActive(false);
                Vibration.vibrate([0, 500, 200, 500]); // Victory vibe
                // Could verify completed here
            }
        }
    };

    const reset = () => {
        setIsActive(false);
        setSeconds(0);
        setLevel(0);
    };

    const toggle = () => {
        setIsActive(!isActive);
    };

    // calculate progress for circle ring logic if needed, but pulsing orb is better
    // Show active level label
    const activeLabel = level < 4 ? LEVELS[level].label : 'Complete';

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>17-Second Method</Text>
                <TouchableOpacity
                    onPress={() => setTutorialVisible(true)}
                    style={styles.backButton}
                >
                    <Ionicons name="information-circle-outline" size={24} color={theme.secondary} />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <Text style={styles.instruction}>
                    Hold a pure thought of your desire.
                    {'\n'}Focus only on the feeling.
                </Text>

                <View style={styles.timerContainer}>
                    <Animated.View
                        style={[
                            styles.breathingCircle,
                            {
                                transform: [{ scale: scaleAnim }],
                                backgroundColor: isActive
                                    ? theme.primary
                                    : theme.textSecondary + '33',
                            },
                        ]}
                    >
                        <View style={styles.innerCircle}>
                            <Text style={styles.timerText}>{seconds}</Text>
                            <Text style={styles.timerSub}>sec</Text>
                        </View>
                    </Animated.View>
                </View>

                <View style={styles.milestones}>
                    {LEVELS.map((lvl, index) => (
                        <View
                            key={index}
                            style={[
                                styles.milestoneItem,
                                seconds >= lvl.seconds && styles.milestoneActive,
                            ]}
                        >
                            <View
                                style={[
                                    styles.dot,
                                    seconds >= lvl.seconds
                                        ? { backgroundColor: theme.success }
                                        : { backgroundColor: theme.textSecondary },
                                ]}
                            />
                            <Text
                                style={[
                                    styles.milestoneText,
                                    seconds >= lvl.seconds && {
                                        color: theme.success,
                                        fontWeight: 'bold',
                                    },
                                ]}
                            >
                                {lvl.seconds}s - {lvl.label}
                            </Text>
                        </View>
                    ))}
                </View>

                <View style={styles.controls}>
                    <TouchableOpacity onPress={toggle} style={styles.playButton}>
                        <Ionicons
                            name={isActive ? 'pause' : 'play'}
                            size={40}
                            color={theme.background}
                            style={{ marginLeft: isActive ? 0 : 4 }}
                        />
                    </TouchableOpacity>

                    {!isActive && seconds > 0 && (
                        <TouchableOpacity onPress={reset} style={styles.resetButton}>
                            <Text style={styles.resetText}>Reset</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <TimerTutorialModal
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
        },
        backButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        content: {
            flex: 1,
            alignItems: 'center',
            padding: 30,
            justifyContent: 'space-around',
        },
        instruction: {
            color: theme.textSecondary,
            textAlign: 'center',
            fontSize: 16,
            lineHeight: 24,
        },
        timerContainer: {
            width: 300,
            height: 300,
            justifyContent: 'center',
            alignItems: 'center',
        },
        breathingCircle: {
            width: 200,
            height: 200,
            borderRadius: 100,
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5,
            shadowRadius: 20,
            elevation: 10,
        },
        innerCircle: {
            alignItems: 'center',
        },
        timerText: {
            color: '#FFF',
            fontSize: 64,
            fontWeight: 'bold',
            fontVariant: ['tabular-nums'],
        },
        timerSub: {
            color: '#FFF',
            opacity: 0.8,
            fontSize: 16,
        },
        milestones: {
            width: '100%',
            paddingHorizontal: 20,
        },
        milestoneItem: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
            opacity: 0.5,
        },
        milestoneActive: {
            opacity: 1,
        },
        dot: {
            width: 10,
            height: 10,
            borderRadius: 5,
            marginRight: 15,
        },
        milestoneText: {
            color: theme.text,
            fontSize: 16,
        },
        controls: {
            alignItems: 'center',
            gap: 20,
        },
        playButton: {
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: theme.text,
            justifyContent: 'center',
            alignItems: 'center',
        },
        resetButton: {
            padding: 10,
        },
        resetText: {
            color: theme.textSecondary,
            fontSize: 16,
        },
    });
