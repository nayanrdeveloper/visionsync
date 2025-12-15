import { useState } from 'react';

import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type PurposeTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

const STEPS = [
    {
        title: 'The Anchor',
        icon: 'anchor',
        desc: 'Your Purpose is your emotional anchor. When things get tough, this is why you keep going.',
        example:
            "It's not about 'I want a car'. It's about 'I want the freedom to travel with my family'.",
    },
    {
        title: "The 'Why'",
        icon: 'flame',
        desc: 'Define what you are running TOWARDS. This is your burning desire.',
        example:
            "Example: 'I am building this business to break the cycle of poverty in my lineage.'",
    },
    {
        title: "The 'Pain'",
        icon: 'fitness',
        desc: 'Define what you are running AWAY from. Use pain as fuel, not poison.',
        example: "Example: 'I refuse to feel small and dependent ever again.'",
    },
];

export default function PurposeTutorialModal({ visible, onClose }: PurposeTutorialModalProps) {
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
                            {step === STEPS.length - 1 ? "I'm Ready" : 'Next'}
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
            maxHeight: '80%', // Limit height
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
            fontSize: 24,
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
            padding: 16,
            borderRadius: 16,
            width: '100%',
            borderLeftWidth: 4,
            borderLeftColor: theme.primary,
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
