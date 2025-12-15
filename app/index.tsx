import { useEffect } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Ionicons } from '@expo/vector-icons';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSequence,
    withTiming,
} from 'react-native-reanimated';

import { Colors } from '../constants/Colors';

export default function SplashScreen() {
    const router = useRouter();
    const opacity = useSharedValue(0);

    useEffect(() => {
        // Fade in, wait, then fade out
        opacity.value = withSequence(
            withTiming(1, { duration: 1000 }),
            withDelay(2000, withTiming(0, { duration: 500 })),
        );

        const timer = setTimeout(() => {
            router.replace('/(tabs)/dashboard');
        }, 3500);

        return () => clearTimeout(timer);
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
        };
    });

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <Animated.View style={[styles.content, animatedStyle]}>
                <View style={styles.logoContainer}>
                    <Ionicons name="eye-outline" size={50} color={Colors.dark.primary} />
                </View>
                <Text style={styles.title}>VisionSync</Text>
                <Text style={styles.tagline}>Manifest Clearly. Live Powerfully.</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
    },
    logoContainer: {
        marginBottom: 20,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(212, 175, 55, 0.1)', // Gold with opacity
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.dark.primary,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: Colors.dark.primary,
        marginBottom: 10,
        letterSpacing: 2,
        fontFamily: 'System',
    },
    tagline: {
        fontSize: 16,
        color: Colors.dark.textSecondary,
        fontStyle: 'italic',
        letterSpacing: 0.5,
    },
});
