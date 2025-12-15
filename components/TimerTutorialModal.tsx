import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type TimerTutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

export default function TimerTutorialModal({ visible, onClose }: TimerTutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Why 17 Seconds?</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <Text style={styles.intro}>
                            According to Abraham-Hicks, 17 seconds of pure focus is the combustion
                            point for manifestation.
                        </Text>

                        <View style={styles.section}>
                            <View style={styles.row}>
                                <View
                                    style={[styles.badge, { backgroundColor: theme.textSecondary }]}
                                >
                                    <Text style={styles.badgeText}>17s</Text>
                                </View>
                                <View style={styles.rowText}>
                                    <Text style={styles.rowTitle}>Ignition</Text>
                                    <Text style={styles.rowDesc}>
                                        Pass 17 seconds and you activate the Law of Attraction.
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.connector} />

                            <View style={styles.row}>
                                <View style={[styles.badge, { backgroundColor: theme.primary }]}>
                                    <Text style={styles.badgeText}>34s</Text>
                                </View>
                                <View style={styles.rowText}>
                                    <Text style={styles.rowTitle}>Momentum</Text>
                                    <Text style={styles.rowDesc}>
                                        At 34 seconds, the vibration becomes more stable and
                                        powerful.
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.connector} />

                            <View style={styles.row}>
                                <View style={[styles.badge, { backgroundColor: theme.secondary }]}>
                                    <Text style={styles.badgeText}>68s</Text>
                                </View>
                                <View style={styles.rowText}>
                                    <Text style={styles.rowTitle}>Manifestation</Text>
                                    <Text style={styles.rowDesc}>
                                        68 seconds is equivalent to 2,000 action hours. The thought
                                        is now on its way to becoming things.
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.tipBox}>
                            <Ionicons name="bulb-outline" size={24} color={theme.primary} />
                            <Text style={styles.tipText}>
                                Focus only on the *feeling* of the wish fulfilled. If you get
                                distracted, reset and start again.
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
            height: '65%',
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
        section: {
            marginLeft: 10,
        },
        row: {
            flexDirection: 'row',
            alignItems: 'flex-start',
        },
        badge: {
            width: 40,
            height: 40,
            borderRadius: 20,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 15,
        },
        badgeText: {
            color: '#FFF',
            fontWeight: 'bold',
            fontSize: 12,
        },
        rowText: {
            flex: 1,
            paddingTop: 0,
        },
        rowTitle: {
            color: theme.text,
            fontWeight: 'bold',
            fontSize: 16,
            marginBottom: 4,
        },
        rowDesc: {
            color: theme.textSecondary,
            fontSize: 14,
            lineHeight: 20,
        },
        connector: {
            width: 2,
            height: 30,
            backgroundColor: theme.textSecondary + '33',
            marginLeft: 19, // Center of 40px circle
            marginVertical: 4,
        },
        tipBox: {
            backgroundColor: theme.primary + '1A',
            padding: 16,
            borderRadius: 16,
            marginTop: 30,
            flexDirection: 'row',
            gap: 12,
        },
        tipText: {
            flex: 1,
            color: theme.text,
            fontSize: 14,
            lineHeight: 20,
        },
    });
