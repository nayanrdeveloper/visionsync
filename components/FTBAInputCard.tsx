import { useEffect, useState } from 'react';

import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { useTheme } from '../hooks/useTheme';
import { getPositivitySuggestion } from '../utils/positivityTransformer';
import FTBAGuideModal from './FTBAGuideModal';
import PositivitySuggestionModal from './PositivitySuggestionModal';

type FTBAInputCardProps = {
    type: 'feel' | 'think' | 'believe' | 'act';
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
    index: number;
    emotion?: string; // For 'Feel' type
    onEmotionChange?: (emotion: string) => void;
    intensity?: number;
    onIntensityChange?: (start: number) => void;
    isHelpful?: boolean | null;
    onHelpfulChange?: (val: boolean) => void;
    selectedEmotion?: string; // For mismatch check in Think step
};

const CONFIG = {
    feel: {
        label: 'Feel',
        icon: 'heart' as const,
        color: '#E91E63',
        question: 'How do you feel right now?',
    },
    think: {
        label: 'Think',
        icon: 'bulb' as const,
        color: '#2196F3',
        question: 'What thoughts are supporting me?',
    },
    believe: {
        label: 'Believe',
        icon: 'infinite' as const,
        color: '#9C27B0',
        question: 'What is my core belief today?',
    },
    act: {
        label: 'Act',
        icon: 'flash' as const,
        color: '#FF9800',
        question: 'What inspired action did I take?',
    },
};

const EMOTIONS = ['😊 Grateful', '😌 Calm', '🤩 Excited', '💪 Confident', '😐 Okay', '😔 Low'];

export default function FTBAInputCard({
    type,
    value,
    onChange,
    placeholder,
    index,
    emotion,
    onEmotionChange,
    intensity,
    onIntensityChange,
    isHelpful,
    onHelpfulChange,
    selectedEmotion,
}: FTBAInputCardProps) {
    const theme = useTheme();
    const styles = getStyles(theme);
    const config = CONFIG[type];
    const [guideVisible, setGuideVisible] = useState(false);

    // Mismatch state
    const [showMismatchWarning, setShowMismatchWarning] = useState(false);

    // Positivity Modal
    const [suggestionVisible, setSuggestionVisible] = useState(false);
    const [suggestionData, setSuggestionData] = useState<any>(null);

    const handleFocus = () => {
        if (!value.trim()) {
            setGuideVisible(true); // Auto-show guide if empty
        }
    };

    const handleSelectGuide = (text: string) => {
        onChange(text);
        setGuideVisible(false);
    };

    // Mismatch detection for Think step
    useEffect(() => {
        if (type === 'think' && value.length > 5 && selectedEmotion) {
            const negativeEmotions = ['Low', 'Sad', 'Anxious', 'Fear', 'Angry']; // Match EMOTIONS or keywords
            const positiveKeywords = ['fine', 'good', 'ok', 'okay', 'great', 'happy'];

            // Check if selected emotion implies negativity (e.g. "Low" or " 😔 Low")
            const isNegativeEmotion = negativeEmotions.some((e) => selectedEmotion.includes(e));
            const isPositiveThought = positiveKeywords.some((w) => value.toLowerCase().includes(w));

            if (isNegativeEmotion && isPositiveThought) {
                setShowMismatchWarning(true);
            } else {
                setShowMismatchWarning(false);
            }
        } else {
            setShowMismatchWarning(false);
        }
    }, [value, type, selectedEmotion]);

    const handleRewrite = () => {
        const suggestion = getPositivitySuggestion(value);
        if (suggestion) {
            setSuggestionData(suggestion);
            setSuggestionVisible(true);
        } else {
            // alert("Great job! No negative patterns detected specifically.");
        }
    };

    return (
        <Animated.View
            entering={FadeInDown.delay(index * 100).springify()}
            style={styles.container}
        >
            <View style={styles.header}>
                <View style={[styles.titleRow]}>
                    <View style={[styles.iconBox, { backgroundColor: `${config.color}20` }]}>
                        <Ionicons name={config.icon} size={20} color={config.color} />
                    </View>
                    <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>
                </View>

                {/* Guide Button */}
                <TouchableOpacity onPress={() => setGuideVisible(true)} style={styles.guideButton}>
                    <Ionicons name="sparkles" size={14} color={theme.textSecondary} />
                    <Text style={styles.guideText}>Guide</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.question}>{config.question}</Text>

            {/* FEEL: Emotions Chips */}
            {type === 'feel' && onEmotionChange && (
                <View style={styles.emotionsContainer}>
                    {EMOTIONS.map((emoji) => (
                        <TouchableOpacity
                            key={emoji}
                            style={[
                                styles.emotionChip,
                                emotion === emoji && {
                                    backgroundColor: config.color,
                                    borderColor: config.color,
                                },
                            ]}
                            onPress={() => onEmotionChange(emoji)}
                        >
                            <Text
                                style={[styles.emotionText, emotion === emoji && { color: '#FFF' }]}
                            >
                                {emoji}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {/* FEEL: Intensity Slider */}
            {type === 'feel' && onIntensityChange && intensity !== undefined && (
                <View style={styles.intensityContainer}>
                    <Text style={styles.subLabel}>Mood Intensity: {intensity}/10</Text>
                    <View style={styles.stepperRow}>
                        <TouchableOpacity
                            style={styles.stepperBtn}
                            onPress={() => onIntensityChange(Math.max(1, intensity - 1))}
                        >
                            <Ionicons name="remove" size={20} color={theme.text} />
                        </TouchableOpacity>

                        <View style={styles.intensityBar}>
                            <View
                                style={[
                                    styles.intensityFill,
                                    {
                                        width: `${(intensity / 10) * 100}%`,
                                        backgroundColor: config.color,
                                    },
                                ]}
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.stepperBtn}
                            onPress={() => onIntensityChange(Math.min(10, intensity + 1))}
                        >
                            <Ionicons name="add" size={20} color={theme.text} />
                        </TouchableOpacity>
                    </View>
                </View>
            )}

            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChange}
                placeholder={placeholder || 'Type here...'}
                placeholderTextColor={theme.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                onFocus={handleFocus}
            />

            {/* THINK: Helpful Toggle */}
            {type === 'think' && onHelpfulChange && isHelpful !== undefined && (
                <View style={styles.toggleContainer}>
                    <Text style={styles.subLabel}>Is this thought helping me?</Text>
                    <View style={styles.toggleRow}>
                        <TouchableOpacity
                            style={[
                                styles.toggleBtn,
                                isHelpful === true && {
                                    backgroundColor: theme.success,
                                    borderColor: theme.success,
                                },
                            ]}
                            onPress={() => onHelpfulChange(true)}
                        >
                            <Text
                                style={[styles.toggleText, isHelpful === true && { color: '#FFF' }]}
                            >
                                Yes, Helping
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.toggleBtn,
                                isHelpful === false && {
                                    backgroundColor: theme.error,
                                    borderColor: theme.error,
                                },
                            ]}
                            onPress={() => onHelpfulChange(false)}
                        >
                            <Text
                                style={[
                                    styles.toggleText,
                                    isHelpful === false && { color: '#FFF' },
                                ]}
                            >
                                No, Hurting
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}

            {/* THINK: Mismatch Warning */}
            {showMismatchWarning && (
                <View style={styles.warningContainer}>
                    <Ionicons name="alert-circle" size={20} color="#856404" />
                    <Text style={styles.warningText}>
                        Your feeling and thought don't match. Be honest.
                    </Text>
                </View>
            )}

            {/* THINK: Rewrite Button */}
            {type === 'think' && value.length > 5 && (
                <TouchableOpacity style={styles.rewriteButton} onPress={handleRewrite}>
                    <Ionicons name="refresh-circle-outline" size={16} color={theme.primary} />
                    <Text style={styles.rewriteText}>Reframing Suggestion</Text>
                </TouchableOpacity>
            )}

            {/* Modals */}
            <FTBAGuideModal
                visible={guideVisible}
                onClose={() => setGuideVisible(false)}
                type={type}
                onSelect={handleSelectGuide}
            />

            <PositivitySuggestionModal
                visible={suggestionVisible}
                onClose={() => setSuggestionVisible(false)}
                data={suggestionData}
                onAccept={(newText) => {
                    onChange(newText);
                    setSuggestionVisible(false);
                    if (onHelpfulChange) onHelpfulChange(true);
                }}
            />
        </Animated.View>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: theme.textSecondary + '0D',
            // Shadow
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 2,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
        },
        titleRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        iconBox: {
            width: 32,
            height: 32,
            borderRadius: 12,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 10,
        },
        label: {
            fontSize: 18,
            fontWeight: 'bold',
            letterSpacing: 0.5,
        },
        guideButton: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 10,
            paddingVertical: 5,
            backgroundColor: theme.textSecondary + '1A',
            borderRadius: 12,
            gap: 4,
        },
        guideText: {
            color: theme.textSecondary,
            fontSize: 12,
            fontWeight: '600',
        },
        question: {
            color: theme.text,
            fontSize: 16,
            marginBottom: 12,
            fontWeight: '500',
        },
        input: {
            backgroundColor: theme.background,
            borderRadius: 12,
            padding: 12,
            color: theme.text,
            fontSize: 15,
            minHeight: 80,
        },
        // Emotions
        emotionsContainer: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 16,
        },
        emotionChip: {
            paddingVertical: 6,
            paddingHorizontal: 12,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: theme.textSecondary,
        },
        emotionText: {
            color: theme.textSecondary,
            fontSize: 12,
        },
        // Slider
        intensityContainer: {
            marginBottom: 16,
        },
        subLabel: {
            color: theme.textSecondary,
            fontSize: 12,
            fontWeight: '600',
            marginBottom: 8,
        },
        stepperRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },
        stepperBtn: {
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: theme.background,
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.border || '#EEE',
        },
        intensityBar: {
            flex: 1,
            height: 8,
            backgroundColor: theme.background,
            borderRadius: 4,
            overflow: 'hidden',
        },
        intensityFill: {
            height: '100%',
            borderRadius: 4,
        },
        // Toggle
        toggleContainer: {
            marginTop: 12,
        },
        toggleRow: {
            flexDirection: 'row',
            gap: 12,
        },
        toggleBtn: {
            flex: 1,
            paddingVertical: 10,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.border || '#DDD',
            alignItems: 'center',
            backgroundColor: theme.background,
        },
        toggleText: {
            fontSize: 13,
            fontWeight: '600',
            color: theme.textSecondary,
        },
        // Warning
        warningContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#FFF3CD',
            padding: 10,
            borderRadius: 8,
            marginTop: 12,
            gap: 8,
            borderLeftWidth: 3,
            borderLeftColor: '#856404',
        },
        warningText: {
            color: '#856404',
            fontSize: 13,
            flex: 1,
        },
        // Rewrite
        rewriteButton: {
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'flex-end',
            marginTop: 8,
            gap: 4,
            padding: 4,
        },
        rewriteText: {
            color: theme.primary,
            fontSize: 12,
            fontWeight: '600',
        },
    });
