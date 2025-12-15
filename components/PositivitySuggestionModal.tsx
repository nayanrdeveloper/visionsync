import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type PositivitySuggestionModalProps = {
    visible: boolean;
    onClose: () => void;
    original: string;
    transformed: string;
    explanation: string;
    onApply: () => void;
};

export default function PositivitySuggestionModal({
    visible,
    onClose,
    original,
    transformed,
    explanation,
    onApply,
}: PositivitySuggestionModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <View style={styles.titleRow}>
                            <Ionicons name="sparkles" size={20} color={theme.primary} />
                            <Text style={styles.title}>Alchemy Rewrite</Text>
                        </View>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.label}>You wrote:</Text>
                    <View style={styles.originalBox}>
                        <Text style={styles.originalText}>"{original}"</Text>
                    </View>

                    <View style={styles.arrowContainer}>
                        <Ionicons name="arrow-down" size={24} color={theme.textSecondary} />
                    </View>

                    <Text style={[styles.label, { color: theme.success }]}>High Vibe Shift:</Text>
                    <View style={styles.transformedBox}>
                        <Text style={styles.transformedText}>"{transformed}"</Text>
                    </View>

                    <View style={styles.explanationBox}>
                        <Ionicons name="bulb-outline" size={16} color={theme.textSecondary} />
                        <Text style={styles.explanationText}>{explanation}</Text>
                    </View>

                    <TouchableOpacity style={styles.applyButton} onPress={onApply}>
                        <Text style={styles.applyButtonText}>Yes, Rewrite It!</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            padding: 20,
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 10,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
        },
        titleRow: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
        },
        title: {
            fontSize: 18,
            fontWeight: 'bold',
            color: theme.text,
        },
        label: {
            fontSize: 12,
            fontWeight: '600',
            color: theme.textSecondary,
            marginBottom: 6,
            textTransform: 'uppercase',
        },
        originalBox: {
            backgroundColor: theme.error + '1A',
            padding: 16,
            borderRadius: 12,
            marginBottom: 10,
            borderLeftWidth: 3,
            borderLeftColor: theme.error,
        },
        originalText: {
            color: theme.text,
            fontSize: 16,
            fontStyle: 'italic',
        },
        arrowContainer: {
            alignItems: 'center',
            marginBottom: 10,
        },
        transformedBox: {
            backgroundColor: theme.success + '1A',
            padding: 16,
            borderRadius: 12,
            marginBottom: 20,
            borderLeftWidth: 3,
            borderLeftColor: theme.success,
        },
        transformedText: {
            color: theme.text,
            fontSize: 16,
            fontWeight: '500',
        },
        explanationBox: {
            flexDirection: 'row',
            gap: 8,
            backgroundColor: theme.background,
            padding: 12,
            borderRadius: 8,
            marginBottom: 20,
        },
        explanationText: {
            color: theme.textSecondary,
            fontSize: 13,
            flex: 1,
            lineHeight: 18,
        },
        applyButton: {
            backgroundColor: theme.primary,
            paddingVertical: 16,
            borderRadius: 30,
            alignItems: 'center',
        },
        applyButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
    });
