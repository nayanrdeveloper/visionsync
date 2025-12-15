import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type FocusTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

export default function FocusTutorialModal({ visible, onClose }: FocusTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>The Focus Wheel</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.intro}>
                            Shift your vibration from resistance to relief. Based on the teachings
                            of Abraham-Hicks.
                        </Text>

                        <View style={styles.stepContainer}>
                            <Text style={styles.stepTitle}>1. The Center (Contrast)</Text>
                            <Text style={styles.stepDesc}>
                                Identify the negative thought or situation that is bothering you.
                                Place it in the center.
                            </Text>
                        </View>

                        <View style={styles.arrowContainer}>
                            <Ionicons name="arrow-down" size={20} color={theme.textSecondary} />
                        </View>

                        <View style={styles.stepContainer}>
                            <Text style={styles.stepTitle}>2. The Goal (Desire)</Text>
                            <Text style={styles.stepDesc}>
                                What do you WANT to feel instead? This is your destination.
                            </Text>
                        </View>

                        <View style={styles.arrowContainer}>
                            <Ionicons name="arrow-down" size={20} color={theme.textSecondary} />
                        </View>

                        <View style={styles.stepContainer}>
                            <Text style={styles.stepTitle}>3. The 12 Spokes (Bridge)</Text>
                            <Text style={styles.stepDesc}>
                                Start writing general, soothing statements that you can believe
                                *right now*.
                                {'\n\n'}
                                Start slow: "It's possible things could get better..."
                                {'\n'}
                                Build momentum: "I've handled tough things before..."
                                {'\n'}
                                Until you reach the goal feeling.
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
            height: '70%',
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
        stepContainer: {
            backgroundColor: theme.primary + '0D',
            padding: 16,
            borderRadius: 16,
            borderLeftWidth: 3,
            borderLeftColor: theme.primary,
        },
        stepTitle: {
            fontSize: 16,
            fontWeight: 'bold',
            color: theme.primary,
            marginBottom: 4,
        },
        stepDesc: {
            color: theme.text,
            fontSize: 14,
            lineHeight: 20,
        },
        arrowContainer: {
            alignItems: 'center',
            marginVertical: 10,
        },
    });
