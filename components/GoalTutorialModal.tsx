import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type TutorialMode = 'general' | 'why' | 'rewrite';

type GoalTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
    mode?: TutorialMode;
};

export default function GoalTutorialModal({
    visible,
    onClose,
    mode = 'general',
}: GoalTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    const renderContent = () => {
        switch (mode) {
            case 'rewrite':
                return (
                    <>
                        <Text style={styles.title}>Goal Rewriting 101</Text>
                        <View style={styles.quoteBlock}>
                            <Ionicons
                                name="create"
                                size={20}
                                color={theme.primary}
                                style={styles.quoteIcon}
                            />
                            <Text style={styles.quoteText}>
                                "Vague goals produce vague results."
                            </Text>
                            <Text style={styles.quoteAuthor}>- Jack Canfield</Text>
                        </View>
                        <Text style={styles.intro}>
                            Your goal must be precise, present-tense, and positive.
                        </Text>

                        {/* Rewrite Example */}
                        <View style={[styles.card, styles.negativeCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="close-circle" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    🔴 Bad Draft
                                </Text>
                            </View>
                            <Text style={styles.goalText}>"I need money urgently."</Text>
                            <Text style={styles.reasonText}>
                                Reason: Desperation lowers vibration. "Need" implies lack.
                            </Text>
                        </View>

                        <View style={styles.arrowContainer}>
                            <Ionicons name="arrow-down" size={30} color={theme.textSecondary} />
                        </View>

                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="checkmark-circle" size={24} color={theme.success} />
                                <Text style={[styles.cardTitle, { color: theme.success }]}>
                                    🟢 Good Rewrite
                                </Text>
                            </View>
                            <Text style={styles.goalText}>
                                "I earn ₹1,50,000/month with ease by delivering excellent work."
                            </Text>
                            <Text style={styles.reasonText}>
                                Reason: Specific, present tense ("I earn"), and emotionally positive
                                ("with ease").
                            </Text>
                        </View>
                    </>
                );

            case 'why':
                return (
                    <>
                        <Text style={styles.title}>The Power of "Why"</Text>
                        <View style={styles.quoteBlock}>
                            <Ionicons
                                name="bonfire"
                                size={20}
                                color={theme.primary}
                                style={styles.quoteIcon}
                            />
                            <Text style={styles.quoteText}>
                                "He who has a why to live can bear almost any how."
                            </Text>
                            <Text style={styles.quoteAuthor}>- Friedrich Nietzsche</Text>
                        </View>
                        <Text style={styles.intro}>
                            Your motivation determines the frequency of your attraction.
                        </Text>

                        {/* Why Example */}
                        <View style={[styles.card, styles.negativeCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="close-circle" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    🔴 Low Vibration Why
                                </Text>
                            </View>
                            <Text style={styles.goalText}>
                                "Because I hate being poor and paying rent is stressful."
                            </Text>
                            <Text style={styles.reasonText}>
                                Focus: Fear & Lack. This attracts more stress.
                            </Text>
                        </View>

                        <View style={styles.arrowContainer}>
                            <Ionicons name="arrow-down" size={30} color={theme.textSecondary} />
                        </View>

                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="checkmark-circle" size={24} color={theme.success} />
                                <Text style={[styles.cardTitle, { color: theme.success }]}>
                                    🟢 High Vibration Why
                                </Text>
                            </View>
                            <Text style={styles.goalText}>
                                "Because I want financial freedom to grow confidently and support my
                                family."
                            </Text>
                            <Text style={styles.reasonText}>
                                Focus: Growth & Love. This attracts abundance.
                            </Text>
                        </View>
                    </>
                );

            case 'general':
            default:
                return (
                    <>
                        <Text style={styles.title}>Goal Setting 101</Text>
                        <View style={styles.quoteBlock}>
                            <Ionicons
                                name="sparkles"
                                size={20}
                                color={theme.primary}
                                style={styles.quoteIcon}
                            />
                            <Text style={styles.quoteText}>
                                "Setting goals is the first step in turning the invisible into the
                                visible."
                            </Text>
                            <Text style={styles.quoteAuthor}>- Tony Robbins</Text>
                        </View>
                        <Text style={styles.intro}>
                            Effective goals are Specific, Time-bound, and Emotionally charged.
                        </Text>
                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="checkmark-circle" size={24} color={theme.success} />
                                <Text style={[styles.cardTitle, { color: theme.success }]}>
                                    🟢 Positive Example
                                </Text>
                            </View>
                            <Text style={styles.goalText}>
                                “I earn ₹1,50,000 per month by Dec 2026 through my design skills. I
                                enjoy working with 3–4 long-term clients.”
                            </Text>
                        </View>
                        <View style={[styles.card, styles.negativeCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="close-circle" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    🔴 Negative Example
                                </Text>
                            </View>
                            <Text style={styles.goalText}>“I want to be rich someday.”</Text>
                        </View>
                    </>
                );
        }
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <View style={{ width: 24 }} />
                        {/* Title is rendered in content to be dynamic if needed, or we keep it here but standard? 
                            Actually, title changes based on mode, so I removed it from fixed header above and put in content.
                            But close button needs to be top right.
                        */}
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {renderContent()}
                        <View style={{ height: 40 }} />
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        modalOverlay: {
            flex: 1,
            backgroundColor: theme.overlay,
            justifyContent: 'flex-end',
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            height: '85%',
            padding: 20,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginBottom: 10,
        },
        title: {
            fontSize: 22,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 20,
            marginTop: -10,
        },
        closeButton: {
            padding: 5,
            backgroundColor: theme.textSecondary + '1A',
            borderRadius: 20,
        },
        quoteBlock: {
            backgroundColor: theme.textSecondary + '0D',
            padding: 16,
            borderRadius: 12,
            marginBottom: 20,
            borderLeftWidth: 4,
            borderLeftColor: theme.primary,
        },
        quoteIcon: {
            marginBottom: 8,
            opacity: 0.8,
        },
        quoteText: {
            color: theme.text,
            fontSize: 16,
            fontStyle: 'italic',
            lineHeight: 24,
            marginBottom: 8,
        },
        quoteAuthor: {
            color: theme.textSecondary,
            fontSize: 14,
            textAlign: 'right',
            fontWeight: 'bold',
        },
        intro: {
            color: theme.textSecondary,
            marginBottom: 20,
            fontSize: 14,
            lineHeight: 20,
        },
        card: {
            padding: 16,
            borderRadius: 16,
            marginBottom: 10,
            borderWidth: 1,
        },
        positiveCard: {
            backgroundColor: theme.success + '0D',
            borderColor: theme.success + '33',
        },
        negativeCard: {
            backgroundColor: theme.error + '0D',
            borderColor: theme.error + '33',
        },
        cardHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
        },
        cardTitle: {
            fontWeight: 'bold',
            fontSize: 16,
            marginLeft: 8,
        },
        goalText: {
            color: theme.text,
            fontSize: 16,
            fontWeight: 'bold',
            marginBottom: 8,
            lineHeight: 24,
        },
        reasonText: {
            color: theme.textSecondary,
            fontSize: 14,
            fontStyle: 'italic',
        },
        arrowContainer: {
            alignItems: 'center',
            marginVertical: 10,
        },
    });
