import { useState } from 'react';

import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type AppWalkthroughModalProps = {
    visible: boolean;
    onClose: () => void;
};

const STEPS = [
    {
        title: '1. Start with Purpose',
        icon: 'finger-print',
        desc: "Define your 'Why'. This is your anchor.",
        example:
            "Example: 'I want financial freedom not for luxury, but to give my family security and time.'",
        action: 'Go to: Safe Space',
    },
    {
        title: '2. Daily Check-in (FTBA)',
        icon: 'infinite',
        desc: 'Shift your vibration instantly. Feel, Think, Believe, Act.',
        example:
            "Feel 'Anxious'? -> Shift to 'Calm' by breathing. \nChange 'I can't' (Think) -> 'I am learning' (Believe).",
        action: 'Go to: New FTBA',
    },
    {
        title: '3. Visualize & Affirm',
        icon: 'eye',
        desc: 'See it. Say it. Believing is seeing.',
        example:
            "Vision Board: Add photo of your dream home. \nAffirmation: 'I am living in my dream home now.'",
        action: 'Go to: Vision / Affirmations',
    },
    {
        title: '4. Take Inspired Action',
        icon: 'flash',
        desc: 'Manifestation requires motion.',
        example: "Goal: 'Launch Business' \nToday's Action: 'Buy the domain name.' (Small step)",
        action: 'Go to: Action Planner',
    },
];

export default function AppWalkthroughModal({ visible, onClose }: AppWalkthroughModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);
    const [step, setStep] = useState(0);

    const handleNext = () => {
        if (step < STEPS.length - 1) {
            setStep(step + 1);
        } else {
            onClose();
            setStep(0); // Reset for next time
        }
    };

    const currentStep = STEPS[step];

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    {/* Progress Bar */}
                    <View style={styles.progressContainer}>
                        {STEPS.map((_, i) => (
                            <View
                                key={i}
                                style={[
                                    styles.progressDot,
                                    i === step && styles.activeDot,
                                    i < step && styles.completedDot,
                                ]}
                            />
                        ))}
                    </View>

                    {/* Step Content */}
                    <View style={styles.stepHeader}>
                        <View style={[styles.iconBox, { backgroundColor: theme.primary + '1A' }]}>
                            <Ionicons
                                name={currentStep.icon as any}
                                size={32}
                                color={theme.primary}
                            />
                        </View>
                        <Text style={styles.stepTitle}>{currentStep.title}</Text>
                    </View>

                    <Text style={styles.stepDesc}>{currentStep.desc}</Text>

                    <View style={styles.exampleBox}>
                        <Text style={styles.exampleLabel}>💡 Example:</Text>
                        <Text style={styles.exampleText}>{currentStep.example}</Text>
                    </View>

                    <View style={styles.actionBox}>
                        <Ionicons
                            name="arrow-forward-circle-outline"
                            size={20}
                            color={theme.textSecondary}
                        />
                        <Text style={styles.actionText}>{currentStep.action}</Text>
                    </View>

                    {/* Footer Buttons */}
                    <View style={styles.footer}>
                        {step > 0 ? (
                            <TouchableOpacity
                                onPress={() => setStep(step - 1)}
                                style={styles.backButton}
                            >
                                <Text style={styles.backText}>Back</Text>
                            </TouchableOpacity>
                        ) : (
                            <View style={{ flex: 1 }} />
                        )}

                        <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
                            <Text style={styles.nextText}>
                                {step === STEPS.length - 1 ? 'Start Manifesting' : 'Next Step'}
                            </Text>
                            <Ionicons
                                name={
                                    step === STEPS.length - 1 ? 'rocket-outline' : 'chevron-forward'
                                }
                                size={20}
                                color={theme.background}
                            />
                        </TouchableOpacity>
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
            backgroundColor: 'rgba(0,0,0,0.7)',
            justifyContent: 'center',
            padding: 20,
        },
        modalContent: {
            backgroundColor: theme.surface,
            borderRadius: 24,
            padding: 24,
            minHeight: 450,
            justifyContent: 'space-between',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.2,
            shadowRadius: 20,
            elevation: 10,
        },
        progressContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 8,
            marginBottom: 30,
        },
        progressDot: {
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: theme.textSecondary + '33',
        },
        activeDot: {
            backgroundColor: theme.primary,
            width: 24,
        },
        completedDot: {
            backgroundColor: theme.success,
        },
        stepHeader: {
            alignItems: 'center',
            marginBottom: 20,
        },
        iconBox: {
            width: 64,
            height: 64,
            borderRadius: 32,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 16,
        },
        stepTitle: {
            fontSize: 22,
            fontWeight: 'bold',
            color: theme.text,
            textAlign: 'center',
        },
        stepDesc: {
            fontSize: 16,
            color: theme.textSecondary,
            textAlign: 'center',
            lineHeight: 24,
            marginBottom: 24,
        },
        exampleBox: {
            backgroundColor: theme.background,
            padding: 16,
            borderRadius: 16,
            borderLeftWidth: 4,
            borderLeftColor: '#FFD700', // Gold for example
            marginBottom: 20,
        },
        exampleLabel: {
            fontSize: 14,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 4,
        },
        exampleText: {
            fontSize: 14,
            color: theme.text,
            fontStyle: 'italic',
            lineHeight: 20,
        },
        actionBox: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginBottom: 20,
        },
        actionText: {
            color: theme.textSecondary,
            fontSize: 14,
            fontWeight: '600',
        },
        footer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 10,
        },
        backButton: {
            padding: 16,
            flex: 1,
        },
        backText: {
            color: theme.textSecondary,
            fontWeight: '600',
        },
        nextButton: {
            flex: 1, // Actually maybe 1.5?
            backgroundColor: theme.primary,
            paddingVertical: 16,
            paddingHorizontal: 24,
            borderRadius: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
        },
        nextText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
    });
