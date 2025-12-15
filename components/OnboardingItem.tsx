import { StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { Colors } from '../constants/Colors';

export type SlideData = {
    id: string;
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
    isInput?: boolean;
    example?: {
        good: {
            title: string;
            items: string[];
        };
        bad: {
            title: string;
            items: string[];
        };
    };
};

type OnboardingItemProps = {
    item: SlideData;
    nameValue?: string;
    onNameChange?: (text: string) => void;
};

export default function OnboardingItem({ item, nameValue, onNameChange }: OnboardingItemProps) {
    const { width } = useWindowDimensions();

    return (
        <View style={[styles.container, { width }]}>
            <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.iconContainer}>
                <Ionicons name={item.icon} size={100} color={Colors.dark.primary} />
            </Animated.View>

            <View style={styles.textContainer}>
                <Animated.Text entering={FadeInDown.delay(300).duration(500)} style={styles.title}>
                    {item.title}
                </Animated.Text>
                <Animated.Text
                    entering={FadeInDown.delay(500).duration(500)}
                    style={styles.description}
                >
                    {item.description}
                </Animated.Text>
            </View>

            {item.isInput && onNameChange && (
                <Animated.View
                    entering={FadeInDown.delay(600).duration(500)}
                    style={styles.inputContainer}
                >
                    <TextInput
                        style={styles.input}
                        placeholder="Your Name"
                        placeholderTextColor={Colors.dark.textSecondary}
                        value={nameValue}
                        onChangeText={onNameChange}
                        maxLength={20}
                        autoCorrect={false}
                    />
                </Animated.View>
            )}

            {item.example && (
                <Animated.View
                    entering={FadeInDown.delay(700).duration(500)}
                    style={styles.exampleContainer}
                >
                    <View style={[styles.exampleBox, styles.goodBox]}>
                        <Text style={styles.exampleTitle}>Do this: {item.example.good.title}</Text>
                        {item.example.good.items.map((line, index) => (
                            <Text key={index} style={styles.exampleText}>
                                • {line}
                            </Text>
                        ))}
                    </View>
                    <View style={[styles.exampleBox, styles.badBox]}>
                        <Text style={styles.exampleTitle}>Not this: {item.example.bad.title}</Text>
                        {item.example.bad.items.map((line, index) => (
                            <Text key={index} style={styles.exampleText}>
                                • {line}
                            </Text>
                        ))}
                    </View>
                </Animated.View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    iconContainer: {
        marginBottom: 20,
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: 'rgba(212, 175, 55, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(212, 175, 55, 0.2)',
        shadowColor: Colors.dark.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    textContainer: {
        alignItems: 'center',
        paddingHorizontal: 10,
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.dark.primary,
        textAlign: 'center',
        marginBottom: 10,
        letterSpacing: 1,
    },
    description: {
        fontSize: 14,
        color: Colors.dark.textSecondary,
        textAlign: 'center',
        lineHeight: 20,
        paddingHorizontal: 10,
    },
    inputContainer: {
        width: '100%',
        paddingHorizontal: 20,
        marginTop: 10,
    },
    input: {
        backgroundColor: Colors.dark.surface,
        borderWidth: 1,
        borderColor: Colors.dark.primary,
        borderRadius: 12,
        padding: 16,
        color: Colors.dark.text,
        fontSize: 18,
        textAlign: 'center',
    },
    exampleContainer: {
        flexDirection: 'column',
        width: '100%',
        gap: 10,
        paddingHorizontal: 10,
    },
    exampleBox: {
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
    },
    goodBox: {
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        borderColor: Colors.dark.success,
    },
    badBox: {
        backgroundColor: 'rgba(207, 102, 121, 0.1)',
        borderColor: Colors.dark.error,
    },
    exampleTitle: {
        fontWeight: 'bold',
        fontSize: 14,
        marginBottom: 4,
        color: Colors.dark.text,
    },
    exampleText: {
        fontSize: 12,
        color: Colors.dark.textSecondary,
    },
});
