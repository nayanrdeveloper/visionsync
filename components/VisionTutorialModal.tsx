import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type VisionTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

export default function VisionTutorialModal({ visible, onClose }: VisionTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Vision Boarding 101</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.intro}>
                            Your vision board is a visual anchor. The energy you feel when looking
                            at it matters most.
                        </Text>

                        {/* Positive Example */}
                        <View style={[styles.card, styles.positiveCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="checkmark-circle" size={24} color={theme.success} />
                                <Text style={[styles.cardTitle, { color: theme.success }]}>
                                    🟢 Good Alignment
                                </Text>
                            </View>
                            <View style={styles.placeholderImage}>
                                <Ionicons name="business-outline" size={40} color={theme.success} />
                            </View>
                            <Text style={styles.caption}>
                                "I enjoy focused, creative work every day."
                            </Text>
                            <Text style={styles.reasonText}>
                                Why: Focuses on the *feeling* ("enjoy") and the *action*, not just
                                the object.
                            </Text>
                        </View>

                        {/* Negative Example */}
                        <View style={[styles.card, styles.negativeCard]}>
                            <View style={styles.cardHeader}>
                                <Ionicons name="close-circle" size={24} color={theme.error} />
                                <Text style={[styles.cardTitle, { color: theme.error }]}>
                                    🔴 Bad Alignment
                                </Text>
                            </View>
                            <View
                                style={[
                                    styles.placeholderImage,
                                    { backgroundColor: theme.error + '1A' },
                                ]}
                            >
                                <Ionicons name="car-sport-outline" size={40} color={theme.error} />
                            </View>
                            <Text style={styles.caption}>"I want this desperately."</Text>
                            <Text style={styles.reasonText}>
                                Why: Desperation ("want desperately") blocks receiving. It screams
                                "I don't have it".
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
            height: '75%',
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
            marginBottom: 20,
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
            marginBottom: 12,
        },
        cardTitle: {
            fontWeight: 'bold',
            fontSize: 16,
            marginLeft: 8,
        },
        placeholderImage: {
            height: 120,
            width: '100%',
            backgroundColor: theme.success + '1A',
            borderRadius: 8,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10,
        },
        caption: {
            color: theme.text,
            fontSize: 16,
            fontWeight: 'bold',
            marginBottom: 8,
            fontStyle: 'italic',
            textAlign: 'center',
        },
        reasonText: {
            color: theme.textSecondary,
            fontSize: 14,
            lineHeight: 20,
        },
    });
