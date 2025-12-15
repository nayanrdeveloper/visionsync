import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type PracticeMode = '55x5' | '369';

type PracticeTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
    mode: PracticeMode;
};

export default function PracticeTutorialModal({
    visible,
    onClose,
    mode,
}: PracticeTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    const renderContent = () => {
        if (mode === '55x5') {
            return (
                <>
                    <Text style={styles.title}>The 55×5 Method</Text>
                    <Text style={styles.intro}>
                        Write a specific affirmation 55 times, for 5 days in a row. This reprograms
                        the subconscious through repetition and focus.
                    </Text>

                    {/* Positive Example */}
                    <View style={[styles.card, styles.positiveCard]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="checkmark-circle" size={24} color={theme.success} />
                            <Text style={[styles.cardTitle, { color: theme.success }]}>
                                🟢 Good Phrase
                            </Text>
                        </View>
                        <Text style={styles.exampleText}>
                            “I am so happy and grateful now that I earn ₹2,00,000 per month.”
                        </Text>
                    </View>

                    {/* Negative Example */}
                    <View style={[styles.card, styles.negativeCard]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="close-circle" size={24} color={theme.error} />
                            <Text style={[styles.cardTitle, { color: theme.error }]}>
                                🔴 Bad Phrase
                            </Text>
                        </View>
                        <Text style={styles.exampleText}>“I want more money.”</Text>
                        <Text style={styles.reasonText}>
                            Reason: "Wanting" creates more wanting. Be specific and present tense.
                        </Text>
                    </View>
                </>
            );
        } else {
            return (
                <>
                    <Text style={styles.title}>The 3-6-9 Method</Text>
                    <Text style={styles.intro}>
                        Connect with the universe's divine numbers. Write your intention:
                    </Text>

                    {/* Steps */}
                    <View
                        style={[
                            styles.card,
                            { borderColor: theme.primary + '33', backgroundColor: theme.surface },
                        ]}
                    >
                        <View style={styles.stepRow}>
                            <View style={styles.stepBadge}>
                                <Text style={styles.stepText}>3x</Text>
                            </View>
                            <Text style={styles.stepDesc}>Morning: Set the intention.</Text>
                        </View>
                        <Text style={styles.exampleTextSmall}>“I am financially free.”</Text>

                        <View style={[styles.stepRow, { marginTop: 15 }]}>
                            <View style={styles.stepBadge}>
                                <Text style={styles.stepText}>6x</Text>
                            </View>
                            <Text style={styles.stepDesc}>Afternoon: Amplify it.</Text>
                        </View>
                        <Text style={styles.exampleTextSmall}>“Money comes to me easily.”</Text>

                        <View style={[styles.stepRow, { marginTop: 15 }]}>
                            <View style={styles.stepBadge}>
                                <Text style={styles.stepText}>9x</Text>
                            </View>
                            <Text style={styles.stepDesc}>Night: Lock it in with gratitude.</Text>
                        </View>
                        <Text style={styles.exampleTextSmall}>“I receive abundance with joy.”</Text>
                    </View>

                    {/* Negative Example */}
                    <View style={[styles.card, styles.negativeCard]}>
                        <View style={styles.cardHeader}>
                            <Ionicons name="close-circle" size={24} color={theme.error} />
                            <Text style={[styles.cardTitle, { color: theme.error }]}>🔴 Avoid</Text>
                        </View>
                        <Text style={styles.exampleText}>
                            Using “I want…” or “I need…” phrases.
                        </Text>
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
            height: '75%',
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
            marginBottom: 10,
        },
        closeButton: {
            padding: 5,
            backgroundColor: theme.textSecondary + '1A',
            borderRadius: 20,
        },
        intro: {
            color: theme.textSecondary,
            marginBottom: 20,
            fontSize: 15,
            lineHeight: 22,
        },
        card: {
            padding: 16,
            borderRadius: 16,
            marginBottom: 16,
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
        exampleText: {
            color: theme.text,
            fontSize: 16,
            fontStyle: 'italic',
            lineHeight: 24,
            marginBottom: 8,
        },
        exampleTextSmall: {
            color: theme.text,
            fontSize: 14,
            fontStyle: 'italic',
            marginTop: 4,
            marginLeft: 44,
            opacity: 0.8,
        },
        reasonText: {
            color: theme.textSecondary,
            fontSize: 14,
            fontStyle: 'italic',
        },
        stepRow: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        stepBadge: {
            backgroundColor: theme.primary + '1A',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
            marginRight: 10,
            minWidth: 36,
            alignItems: 'center',
        },
        stepText: {
            color: theme.primary,
            fontWeight: 'bold',
        },
        stepDesc: {
            color: theme.text,
            fontWeight: '600',
        },
    });
