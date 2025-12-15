import { useState } from 'react';

import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type ConfidenceModalProps = {
    visible: boolean;
    onClose: () => void;
    onSave: (content: string, prompt: string) => void;
    existingEntry?: { content: string; prompt: string } | null;
};

const PROMPTS = [
    'One thing I did well today...',
    'One strength I am proud of...',
    'A challenge I overcame recently...',
    'Something I love about myself...',
];

export default function ConfidenceModal({
    visible,
    onClose,
    onSave,
    existingEntry,
}: ConfidenceModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    const [promptIndex, setPromptIndex] = useState(0);
    const [content, setContent] = useState('');

    const currentPrompt = PROMPTS[promptIndex];

    const cyclePrompt = () => {
        setPromptIndex((prev) => (prev + 1) % PROMPTS.length);
    };

    const handleSave = () => {
        if (!content.trim()) return;
        onSave(content, currentPrompt);
        setContent(''); // Reset
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <View style={styles.titleRow}>
                            <Ionicons name="shield-checkmark" size={24} color={theme.primary} />
                            <Text style={styles.title}>Daily Confidence</Text>
                        </View>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    {existingEntry ? (
                        <View style={styles.successContainer}>
                            <Ionicons name="trophy" size={60} color="#FF9800" />
                            <Text style={styles.successTitle}>You did it!</Text>
                            <Text style={styles.successDesc}>
                                Streak updated. Come back tomorrow.
                            </Text>

                            <View style={styles.entryBox}>
                                <Text style={styles.promptLabel}>{existingEntry.prompt}</Text>
                                <Text style={styles.entryText}>"{existingEntry.content}"</Text>
                            </View>

                            <TouchableOpacity style={styles.doneButton} onPress={onClose}>
                                <Text style={styles.buttonText}>Keep it Up!</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <>
                            <TouchableOpacity style={styles.promptCard} onPress={cyclePrompt}>
                                <Text style={styles.promptTitle}>Today's Prompt:</Text>
                                <View style={styles.promptRow}>
                                    <Text style={styles.promptText}>{currentPrompt}</Text>
                                    <Ionicons name="refresh" size={16} color={theme.primary} />
                                </View>
                            </TouchableOpacity>

                            <TextInput
                                style={styles.input}
                                value={content}
                                onChangeText={setContent}
                                placeholder="Start typing here..."
                                placeholderTextColor={theme.textSecondary}
                                multiline
                                textAlignVertical="top"
                                autoFocus
                            />

                            <TouchableOpacity
                                style={[
                                    styles.saveButton,
                                    !content.trim() && styles.disabledButton,
                                ]}
                                onPress={handleSave}
                                disabled={!content.trim()}
                            >
                                <Text style={styles.buttonText}>Log My Win</Text>
                            </TouchableOpacity>
                        </>
                    )}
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
            borderRadius: 24,
            padding: 24,
            minHeight: 400,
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
            fontSize: 20,
            fontWeight: 'bold',
            color: theme.text,
        },
        closeButton: {
            padding: 4,
        },
        promptCard: {
            backgroundColor: theme.primary + '1A',
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
        },
        promptTitle: {
            fontSize: 12,
            fontWeight: 'bold',
            color: theme.primary,
            marginBottom: 4,
            textTransform: 'uppercase',
        },
        promptRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        promptText: {
            fontSize: 16,
            color: theme.text,
            fontWeight: '600',
            flex: 1,
        },
        input: {
            backgroundColor: theme.background,
            borderRadius: 16,
            padding: 16,
            height: 150,
            color: theme.text,
            fontSize: 16,
            marginBottom: 20,
        },
        saveButton: {
            backgroundColor: theme.primary,
            borderRadius: 30,
            paddingVertical: 16,
            alignItems: 'center',
        },
        disabledButton: {
            opacity: 0.5,
        },
        buttonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        successContainer: {
            alignItems: 'center',
            paddingVertical: 20,
        },
        successTitle: {
            fontSize: 24,
            fontWeight: 'bold',
            color: theme.text,
            marginTop: 16,
            marginBottom: 8,
        },
        successDesc: {
            color: theme.textSecondary,
            marginBottom: 30,
        },
        entryBox: {
            width: '100%',
            backgroundColor: theme.background,
            padding: 16,
            borderRadius: 16,
            marginBottom: 30,
        },
        promptLabel: {
            fontSize: 12,
            color: theme.textSecondary,
            marginBottom: 8,
        },
        entryText: {
            fontSize: 16,
            color: theme.text,
            fontStyle: 'italic',
        },
        doneButton: {
            backgroundColor: theme.success,
            borderRadius: 30,
            paddingVertical: 16,
            paddingHorizontal: 40,
            alignItems: 'center',
            width: '100%',
        },
    });
