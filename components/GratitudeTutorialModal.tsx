import { useState } from 'react';

import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type GratitudeTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

const STEPS = [
    {
        title: "Feel It, Don't Just List It",
        icon: 'heart',
        desc: 'Gratitude only works if you generate the EMOTION. Writing it mechanically does nothing.',
        example:
            "Don't just write 'Coffee'. Write 'I am grateful for the warmth of this coffee cups in my hands.'",
    },
    {
        title: "The Power of 'Small Wins'",
        icon: 'leaf',
        desc: 'Acknowledge the tiny victories. This trains your brain to scan for success.',
        example: "Example: 'I chose a healthy lunch today' or 'I stayed calm in traffic'.",
    },
    {
        title: "Why 'Evidence'?",
        icon: 'search',
        desc: 'Proving to your brain that manifestation is working builds faith.',
        example:
            'If you manifested a discount or a kind word, log it as EVIDENCE that the Universe is listening.',
    },
];

export default function GratitudeTutorialModal({ visible, onClose }: GratitudeTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);
    const [step, setStep] = useState(0);

    const handleNext = () => {
        if (step < STEPS.length - 1) {
            setStep(step + 1);
        } else {
            onClose();
            setStep(0);
        }
    };

    const currentStep = STEPS[step];

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.counter}>
                            {step + 1} / {STEPS.length}
                        </Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color={theme.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.contentContainer}>
                            <View
                                style={[styles.iconBox, { backgroundColor: theme.primary + '1A' }]}
                            >
                                <Ionicons
                                    name={currentStep.icon as any}
                                    size={40}
                                    color={theme.primary}
                                />
                            </View>
                            <Text style={styles.title}>{currentStep.title}</Text>
                            <Text style={styles.desc}>{currentStep.desc}</Text>

                            <View
                                style={[
                                    styles.exampleBox,
                                    { backgroundColor: theme.textSecondary + '10' },
                                ]}
                            >
                                <Text style={styles.exampleTitle}>💡 Example</Text>
                                <Text style={styles.exampleText}>{currentStep.example}</Text>
                            </View>
                        </View>
                    </ScrollView>

                    {/* Footer */}
                    <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                        <Text style={styles.nextText}>
                            {step === STEPS.length - 1 ? 'Start Journaling' : 'Next'}
                        </Text>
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
            backgroundColor: 'rgba(0,0,0,0.7)',
            justifyContent: 'center',
            padding: 20,
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderRadius: 24,
            padding: 24,
            maxHeight: '80%',
        },
        scrollContent: {
            paddingBottom: 20,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
        },
        counter: {
            color: theme.textSecondary,
            fontWeight: '600',
        },
        contentContainer: {
            alignItems: 'center',
            // flex: 1, // Removed as ScrollView handles height
        },
        iconBox: {
            width: 80,
            height: 80,
            borderRadius: 40,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 20,
        },
        title: {
            fontSize: 22,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 10,
            textAlign: 'center',
        },
        desc: {
            fontSize: 16,
            color: theme.textSecondary,
            textAlign: 'center',
            marginBottom: 30,
            lineHeight: 24,
        },
        exampleBox: {
            // backgroundColor: theme.background, // Changed to theme.textSecondary + '10' in component
            padding: 16,
            borderRadius: 16,
            width: '100%',
            borderLeftWidth: 4,
            borderLeftColor: '#FFD700', // Gold
        },
        exampleTitle: {
            fontSize: 14,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 8,
        },
        exampleText: {
            fontSize: 15,
            color: theme.text,
            fontStyle: 'italic',
            lineHeight: 22,
        },
        nextButton: {
            backgroundColor: theme.primary,
            padding: 16,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 10,
        },
        nextText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
    });
