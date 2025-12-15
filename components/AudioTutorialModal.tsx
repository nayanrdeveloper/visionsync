import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type AudioTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

export default function AudioTutorialModal({ visible, onClose }: AudioTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Subconscious Audio Lab</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.intro}>
                            Record your own voice to bypass the critical mind. Your subconscious
                            trusts your own voice the most.
                        </Text>

                        {/* Positive Example */}
                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="mic" size={24} color={theme.success} />
                                <Text style={[styles.cardTitle, { color: theme.success }]}>
                                    🟢 Good Recording
                                </Text>
                            </View>
                            <Text style={styles.exampleText}>“I am confident and capable.”</Text>
                            <Text style={styles.reasonText}>
                                Why: Present tense ("I am") and definitive. No doubt.
                            </Text>
                        </View>

                        {/* Negative Example */}
                        <View style={[styles.card, styles.negativeCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="mic-off" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    🔴 Bad Recording
                                </Text>
                            </View>
                            <Text style={styles.exampleText}>“I hope I can be confident.”</Text>
                            <Text style={styles.reasonText}>
                                Why: "Hope" implies you don't have it yet. It confirms lack.
                            </Text>
                        </View>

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
            height: '60%',
            padding: 20,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
        },
        title: {
            fontSize: 22,
            fontWeight: 'bold',
            color: theme.text,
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
            fontSize: 18,
            fontWeight: '600',
            marginBottom: 8,
            fontStyle: 'italic',
        },
        reasonText: {
            color: theme.textSecondary,
            fontSize: 14,
            fontStyle: 'italic',
        },
    });
