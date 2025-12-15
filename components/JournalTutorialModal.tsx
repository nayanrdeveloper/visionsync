import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type JournalMode = 'gratitude' | 'scripting' | 'free';

type JournalTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
    mode: JournalMode;
};

export default function JournalTutorialModal({
    visible,
    onClose,
    mode,
}: JournalTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    const renderContent = () => {
        switch (mode) {
            case 'gratitude':
                return (
                    <>
                        <Text style={styles.title}>Gratitude Practice</Text>
                        <Text style={styles.intro}>
                            Gratitude is the highest frequency. Feel it, don't just list it.
                        </Text>

                        {/* Positive Example */}
                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="checkmark-circle" size={24} color={theme.success} />
                                <Text style={[styles.cardTitle, { color: theme.success }]}>
                                    🟢 High Vibration
                                </Text>
                            </View>
                            <Text style={styles.exampleText}>
                                “I’m grateful for my supportive family, my health, and the
                                opportunities coming to me.”
                            </Text>
                        </View>

                        {/* Negative Example */}
                        <View style={[styles.card, styles.negativeCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="close-circle" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    🔴 Low Vibration
                                </Text>
                            </View>
                            <Text style={styles.exampleText}>
                                “I’m grateful but nothing good happens.”
                            </Text>
                            <Text style={styles.reasonText}>
                                Reason: Cancels out gratitude with complaint.
                            </Text>
                        </View>
                    </>
                );

            case 'scripting':
                return (
                    <>
                        <Text style={styles.title}>Scripting Your Reality</Text>
                        <Text style={styles.intro}>
                            Write your future as if it has already happened. Use past tense.
                        </Text>

                        {/* Positive Example */}
                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="checkmark-circle" size={24} color={theme.success} />
                                <Text style={[styles.cardTitle, { color: theme.success }]}>
                                    🟢 Good Scripting
                                </Text>
                            </View>
                            <Text style={styles.exampleText}>
                                “I woke up in my beautiful home and checked 3 new client offers. I
                                feel so calm and abundant.”
                            </Text>
                        </View>

                        {/* Negative Example */}
                        <View style={[styles.card, styles.negativeCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="close-circle" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    🔴 Bad Scripting
                                </Text>
                            </View>
                            <Text style={styles.exampleText}>
                                “I hope one day things change for me.”
                            </Text>
                            <Text style={styles.reasonText}>
                                Reason: Hope implies lack. "One day" pushes it away.
                            </Text>
                        </View>
                    </>
                );

            case 'free':
            default:
                return (
                    <>
                        <Text style={styles.title}>Free Journaling</Text>
                        <Text style={styles.intro}>
                            Clear your mind. Reflect on your wins, release your blocks.
                        </Text>
                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="bulb" size={24} color={theme.primary} />
                                <Text style={[styles.cardTitle, { color: theme.primary }]}>
                                    Prompts
                                </Text>
                            </View>
                            <Text style={styles.exampleText}>• What went well today?</Text>
                            <Text style={styles.exampleText}>
                                • What energy do I want to bring tomorrow?
                            </Text>
                            <Text style={styles.exampleText}>• What am I ready to release?</Text>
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
            height: '70%',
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
        reasonText: {
            color: theme.textSecondary,
            fontSize: 14,
            fontStyle: 'italic',
        },
    });
