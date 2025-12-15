import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type CheckTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

export default function CheckTutorialModal({ visible, onClose }: CheckTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>The Magic Check</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.intro}>
                            A visualization tool from "The Secret" to align your vibration with
                            abundance.
                        </Text>

                        <View style={styles.stepContainer}>
                            <View style={styles.iconBox}>
                                <Ionicons name="pencil" size={24} color={theme.primary} />
                            </View>
                            <View style={styles.stepText}>
                                <Text style={styles.stepTitle}>1. Fill It Out</Text>
                                <Text style={styles.stepDesc}>
                                    Write the exact amount you want to receive. Be specific about
                                    what it is for.
                                </Text>
                            </View>
                        </View>

                        <View style={styles.stepContainer}>
                            <View style={styles.iconBox}>
                                <Ionicons name="eye" size={24} color={theme.success} />
                            </View>
                            <View style={styles.stepText}>
                                <Text style={styles.stepTitle}>2. Visualize</Text>
                                <Text style={styles.stepDesc}>
                                    Look at this check daily. Close your eyes and visualize
                                    *spending* this money.
                                </Text>
                            </View>
                        </View>

                        <View style={styles.stepContainer}>
                            <View style={styles.iconBox}>
                                <Ionicons name="heart" size={24} color={theme.secondary} />
                            </View>
                            <View style={styles.stepText}>
                                <Text style={styles.stepTitle}>3. Feel Gratitude</Text>
                                <Text style={styles.stepDesc}>
                                    Feel as though you have already received it. Gratitude is the
                                    magnet.
                                </Text>
                            </View>
                        </View>

                        <TouchableOpacity style={styles.button} onPress={onClose}>
                            <Text style={styles.buttonText}>I'm Ready by Receive</Text>
                        </TouchableOpacity>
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
            height: '60%', // Shorter than timer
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
            marginBottom: 25,
            fontSize: 15,
            lineHeight: 22,
        },
        stepContainer: {
            flexDirection: 'row',
            marginBottom: 24,
            alignItems: 'center',
        },
        iconBox: {
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 16,
        },
        stepText: {
            flex: 1,
        },
        stepTitle: {
            color: theme.text,
            fontWeight: 'bold',
            fontSize: 16,
            marginBottom: 4,
        },
        stepDesc: {
            color: theme.textSecondary,
            fontSize: 14,
            lineHeight: 20,
        },
        button: {
            backgroundColor: theme.success,
            paddingVertical: 16,
            borderRadius: 30,
            alignItems: 'center',
            marginTop: 10,
        },
        buttonText: {
            color: '#FFF',
            fontWeight: 'bold',
            fontSize: 16,
        },
    });
