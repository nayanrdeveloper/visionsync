import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type MoonRitualModalProps = {
    visible: boolean;
    onClose: () => void;
    phase: string;
    icon: string;
    ritual: string;
    description: string;
};

export default function MoonRitualModal({
    visible,
    onClose,
    phase,
    icon,
    ritual,
    description,
}: MoonRitualModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="fade" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.icon}>{icon}</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.title}>{phase}</Text>

                    <View style={styles.divider} />

                    <View style={styles.section}>
                        <Text style={styles.label}>Cosmic Energy</Text>
                        <Text style={styles.description}>{description}</Text>
                    </View>

                    <View style={styles.ritualBox}>
                        <View style={styles.ritualHeader}>
                            <Ionicons name="sparkles" size={18} color={theme.primary} />
                            <Text style={styles.ritualLabel}>Your Ritual</Text>
                        </View>
                        <Text style={styles.ritualText}>{ritual}</Text>
                    </View>

                    <TouchableOpacity style={styles.actionButton} onPress={onClose}>
                        <Text style={styles.actionButtonText}>Align with Energy</Text>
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
            backgroundColor: theme.overlay,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20,
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderRadius: 24,
            padding: 24,
            width: '100%',
            maxWidth: 340,
            borderWidth: 1,
            borderColor: theme.primary + '33',
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 8,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 10,
        },
        icon: {
            fontSize: 48,
        },
        closeButton: {
            padding: 4,
            backgroundColor: theme.textSecondary + '1A',
            borderRadius: 20,
        },
        title: {
            fontSize: 28,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 16,
        },
        divider: {
            height: 1,
            backgroundColor: theme.textSecondary + '1A',
            marginBottom: 20,
        },
        section: {
            marginBottom: 24,
        },
        label: {
            color: theme.textSecondary,
            fontSize: 12,
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: 1,
            marginBottom: 8,
        },
        description: {
            color: theme.text,
            fontSize: 16,
            lineHeight: 24,
        },
        ritualBox: {
            backgroundColor: theme.primary + '1A',
            borderRadius: 16,
            padding: 16,
            marginBottom: 24,
            borderWidth: 1,
            borderColor: theme.primary + '33',
        },
        ritualHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
            gap: 8,
        },
        ritualLabel: {
            color: theme.primary,
            fontWeight: 'bold',
            fontSize: 14,
        },
        ritualText: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        actionButton: {
            backgroundColor: theme.primary,
            paddingVertical: 16,
            borderRadius: 16,
            alignItems: 'center',
        },
        actionButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
    });
