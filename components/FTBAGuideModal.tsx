import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type FTBAGuideModalProps = {
    visible: boolean;
    onClose: () => void;
    type: 'feel' | 'think' | 'believe' | 'act'; // Updated types to match card
    onSelect: (text: string) => void;
};

const GUIDES = {
    feel: {
        starters: [
            'I feel deeply grateful for...',
            'I am vibrating with excitement about...',
            'I feel a sense of calm and certainty that...',
        ],
        warning: 'I feel worried that...',
    },
    think: {
        starters: [
            'I am choosing thoughts that serve me.',
            'I see evidence of my success everywhere.',
            'My mind is full of creative ideas.',
        ],
        warning: "I don't think I can...",
    },
    believe: {
        starters: [
            'I trust the process completely.',
            'Things are always working in my favor.',
            'This goal is already aligning for me.',
        ],
        warning: 'I hope this works...',
    },
    act: {
        starters: [
            'I took a small inspired step by...',
            'I followed my intuition to...',
            'I prepared myself to receive by...',
        ],
        warning: "I'll start when I'm ready...",
    },
};

export default function FTBAGuideModal({ visible, onClose, type, onSelect }: FTBAGuideModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);
    const guide = GUIDES[type];

    return (
        <Modal visible={visible} animationType="fade" transparent>
            <View style={styles.modalOverlay}>
                <TouchableOpacity style={styles.bgClick} onPress={onClose} />
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>✨ Need Inspiration?</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.subtitle}>Tap to auto-fill:</Text>

                    {guide.starters.map((text, i) => (
                        <TouchableOpacity
                            key={i}
                            style={styles.starterRow}
                            onPress={() => onSelect(text)}
                        >
                            <Ionicons name="copy-outline" size={16} color={theme.primary} />
                            <Text style={styles.starterText}>{text}</Text>
                        </TouchableOpacity>
                    ))}

                    <View style={styles.divider} />

                    <View style={styles.warningBox}>
                        <View style={styles.warningHeader}>
                            <Ionicons name="warning" size={16} color={theme.error} />
                            <Text style={styles.warningTitle}>Avoid low vibration:</Text>
                        </View>
                        <Text style={styles.warningText}>"{guide.warning}"</Text>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)', // Dimmed background
            justifyContent: 'center',
            padding: 20,
        },
        bgClick: {
            ...StyleSheet.absoluteFillObject,
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 24,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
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
            marginBottom: 16,
        },
        title: {
            fontSize: 18,
            fontWeight: 'bold',
            color: theme.text,
        },
        subtitle: {
            color: theme.textSecondary,
            marginBottom: 12,
            fontSize: 14,
        },
        starterRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '1A',
            gap: 12,
        },
        starterText: {
            color: theme.text,
            fontSize: 16,
        },
        divider: {
            height: 1,
            backgroundColor: theme.textSecondary + '1A',
            marginVertical: 16,
        },
        warningBox: {
            backgroundColor: theme.error + '1A',
            padding: 12,
            borderRadius: 12,
            borderLeftWidth: 3,
            borderLeftColor: theme.error,
        },
        warningHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            marginBottom: 4,
        },
        warningTitle: {
            color: theme.error,
            fontWeight: 'bold',
            fontSize: 12,
            textTransform: 'uppercase',
        },
        warningText: {
            color: theme.text, // Keep text readable
            fontStyle: 'italic',
            fontSize: 14,
        },
    });
