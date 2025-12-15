import { useRef, useState } from 'react';

import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ViewToken,
    useWindowDimensions,
} from 'react-native';

import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Ionicons } from '@expo/vector-icons';
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from 'react-native-reanimated';

import OnboardingItem, { SlideData } from '../components/OnboardingItem';
import { Storage, StorageKeys } from '../constants/Storage';
import { useTheme, useThemeMode } from '../hooks/useTheme';

const slides: SlideData[] = [
    {
        id: '1',
        title: 'Manifest Clearly',
        description:
            'Structure your dreams with Goal Setting, Vision Boards, and Guided Rituals. Your offline sanctuary for manifestation.',
        icon: 'sparkles-outline',
    },
    {
        id: '2',
        title: 'Master FTBA',
        description: 'Align your inner state to attract what you desire.',
        icon: 'infinite-outline',
        example: {
            good: {
                title: 'Positive Alignment',
                items: [
                    'Feel: Confident & Grateful',
                    'Think: "My skills add value"',
                    'Believe: "I earn more daily"',
                    'Act: Sent 3 proposals',
                ],
            },
            bad: {
                title: 'Negative Alignment',
                items: [
                    'Feel: Scared & Confused',
                    'Think: "Maybe someday..."',
                    'Believe: "It won\'t work"',
                    'Act: Scrolled social media',
                ],
            },
        },
    },
    {
        id: '3',
        title: '100% Private',
        description:
            'Your dreams are personal. All data is stored locally on your device. No internet required, no tracking.',
        icon: 'shield-checkmark-outline',
    },
    {
        id: '4',
        title: 'One Last Thing...',
        description: 'What should we call you?',
        icon: 'person-outline',
        isInput: true,
    },
];

export default function Onboarding() {
    const router = useRouter();
    const theme = useTheme();
    const themeMode = useThemeMode();
    const styles = getStyles(theme);
    const { width } = useWindowDimensions();
    const flatListRef = useRef<FlatList>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [name, setName] = useState('');
    const scrollX = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler((event) => {
        scrollX.value = event.contentOffset.x;
    });

    const viewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
        if (viewableItems.length > 0 && viewableItems[0].index !== null) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const scrollToNext = async () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
        } else {
            await finishOnboarding();
        }
    };

    const finishOnboarding = async () => {
        const userName = name.trim() || 'Manifestor';
        await Storage.setItem(StorageKeys.USER_NAME, userName);
        await Storage.setItem(StorageKeys.IS_ONBOARDED, 'true');
        router.replace('/dashboard');
    };

    const skip = () => {
        finishOnboarding();
    };

    const Paginator = () => {
        return (
            <View style={styles.paginatorContainer}>
                {slides.map((_, i) => {
                    const animatedDotStyle = useAnimatedStyle(() => {
                        const inputRange = [(i - 1) * width, i * width, (i + 1) * width];

                        const dotWidth = interpolate(
                            scrollX.value,
                            inputRange,
                            [10, 20, 10],
                            Extrapolation.CLAMP,
                        );

                        const opacity = interpolate(
                            scrollX.value,
                            inputRange,
                            [0.3, 1, 0.3],
                            Extrapolation.CLAMP,
                        );

                        return {
                            width: dotWidth,
                            opacity,
                            backgroundColor: theme.primary,
                        };
                    });

                    return (
                        <Animated.View key={i.toString()} style={[styles.dot, animatedDotStyle]} />
                    );
                })}
            </View>
        );
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.container}>
                <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />

                {/* Skip Button */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={skip} style={styles.skipButton}>
                        <Text style={styles.skipText}>Skip</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.listContainer}>
                    <Animated.FlatList
                        ref={flatListRef}
                        data={slides}
                        renderItem={({ item }) => (
                            <OnboardingItem item={item} nameValue={name} onNameChange={setName} />
                        )}
                        keyExtractor={(item) => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        pagingEnabled
                        bounces={false}
                        onScroll={scrollHandler}
                        scrollEventThrottle={32}
                        onViewableItemsChanged={viewableItemsChanged}
                        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
                    />
                </View>

                <View style={styles.footer}>
                    <Paginator />

                    <TouchableOpacity style={styles.button} onPress={scrollToNext}>
                        <Text style={styles.buttonText}>
                            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
                        </Text>
                        {currentIndex !== slides.length - 1 && (
                            <Ionicons
                                name="arrow-forward"
                                size={20}
                                color={theme.background}
                                style={{ marginLeft: 10 }}
                            />
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
            justifyContent: 'center',
            alignItems: 'center',
        },
        header: {
            position: 'absolute',
            top: 60,
            right: 30,
            zIndex: 10,
        },
        skipButton: {
            padding: 10,
        },
        skipText: {
            color: theme.textSecondary,
            fontSize: 16,
        },
        listContainer: {
            flex: 3,
        },
        footer: {
            flex: 1,
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingBottom: 50,
            width: '100%',
        },
        paginatorContainer: {
            flexDirection: 'row',
            height: 64,
        },
        dot: {
            height: 10,
            borderRadius: 5,
            backgroundColor: theme.primary, // Note: Overridden by animated style, but good fallback
            marginHorizontal: 8,
        },
        button: {
            flexDirection: 'row',
            backgroundColor: theme.primary,
            paddingVertical: 16,
            paddingHorizontal: 32,
            borderRadius: 30,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 5,
            width: '80%',
        },
        buttonText: {
            color: theme.background,
            fontSize: 18,
            fontWeight: 'bold',
        },
    });
