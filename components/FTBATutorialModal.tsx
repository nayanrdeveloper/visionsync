import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type FTBATutorialModalProps = {
    visible: boolean;
    onClose: () => void;
};

type ExampleSection = {
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    positive: {
        feel: string;
        think: string;
        believe: string;
        act: string;
    };
    negative: {
        feel: string;
        think: string;
        believe: string;
        act: string;
    };
};

const EXAMPLES: ExampleSection[] = [
    {
        title: 'Career',
        icon: 'briefcase',
        positive: {
            feel: 'Calm, focused, and grateful.',
            think: 'My skills add value and more clients are discovering my work.',
            believe: 'I consistently earn more every month.',
            act: 'Sent 3 messages to potential clients and updated my portfolio.',
        },
        negative: {
            feel: 'Stressed and jealous of others.',
            think: 'Maybe someone will give me work someday.',
            believe: 'I don’t know if this will work.',
            act: 'Scroll social media and do nothing.',
        },
    },
    {
        title: 'Health',
        icon: 'fitness',
        positive: {
            feel: 'Energetic',
            think: 'My body responds positively',
            believe: 'I’m becoming stronger daily',
            act: 'Walked 30 mins + drank 2L water',
        },
        negative: {
            feel: 'Hopeless',
            think: 'I will start later',
            believe: 'I can’t change my health',
            act: 'Did nothing',
        },
    },
    {
        title: 'Relationship',
        icon: 'heart',
        positive: {
            feel: 'Loved and open',
            think: 'I attract healthy people',
            believe: 'My relationships improve daily',
            act: 'Sent caring messages to family/friends',
        },
        negative: {
            feel: 'Lonely and insecure',
            think: 'Nobody loves me',
            believe: 'I’ll always be alone',
            act: 'Compare on social media',
        },
    },
    {
        title: 'Money / Wealth',
        icon: 'cash',
        positive: {
            feel: 'Abundant, peaceful, and confident about my financial growth.',
            think: 'Money flows to me through meaningful work.',
            believe: 'I naturally attract higher income every month.',
            act: 'Sent 2 proposals for paid work.',
        },
        negative: {
            feel: 'Stressed, worried, and desperate for money.',
            think: 'I never have enough money… everything is too expensive.',
            believe: 'Money doesn’t come to me easily.',
            act: 'Ignored financial planning, procrastinated.',
        },
    },
];

export default function FTBATutorialModal({ visible, onClose }: FTBATutorialModalProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>FTBA Examples</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        {/* Quote Block */}
                        <View style={styles.quoteBlock}>
                            <Ionicons
                                name="chatbubble-ellipses-outline"
                                size={20}
                                color={theme.primary}
                                style={styles.quoteIcon}
                            />
                            <Text style={styles.quoteText}>
                                "What you think, you become. What you feel, you attract. What you
                                imagine, you create."
                            </Text>
                            <Text style={styles.quoteAuthor}>- Buddha</Text>
                        </View>

                        <Text style={styles.subtitle}>
                            Learn how to align your Feeling, Thinking, Believing, and Acting.
                        </Text>

                        {EXAMPLES.map((item, index) => (
                            <View key={index} style={styles.section}>
                                <View style={styles.sectionHeader}>
                                    <Ionicons
                                        name={item.icon}
                                        size={20}
                                        color={theme.primary}
                                        style={{ marginRight: 8 }}
                                    />
                                    <Text style={styles.sectionTitle}>{item.title}</Text>
                                </View>

                                {/* Positive */}
                                <View style={[styles.card, styles.positiveCard]}>
                                    <Text style={[styles.cardTitle, { color: theme.success }]}>
                                        🟢 Positive Alignment
                                    </Text>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Feel:</Text>
                                        <Text style={styles.value}>{item.positive.feel}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Think:</Text>
                                        <Text style={styles.value}>{item.positive.think}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Believe:</Text>
                                        <Text style={styles.value}>{item.positive.believe}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Act:</Text>
                                        <Text style={styles.value}>{item.positive.act}</Text>
                                    </View>
                                </View>

                                {/* Negative */}
                                <View style={[styles.card, styles.negativeCard]}>
                                    <Text style={[styles.cardTitle, { color: theme.error }]}>
                                        🔴 Negative Alignment
                                    </Text>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Feel:</Text>
                                        <Text style={styles.value}>{item.negative.feel}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Think:</Text>
                                        <Text style={styles.value}>{item.negative.think}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Believe:</Text>
                                        <Text style={styles.value}>{item.negative.believe}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Act:</Text>
                                        <Text style={styles.value}>{item.negative.act}</Text>
                                    </View>
                                </View>
                            </View>
                        ))}

                        <View style={{ height: 20 }} />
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
            height: '90%',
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
        scrollContent: {
            paddingBottom: 40,
        },
        quoteBlock: {
            backgroundColor: theme.textSecondary + '0D', // very light tint
            padding: 16,
            borderRadius: 12,
            marginBottom: 20,
            borderLeftWidth: 4,
            borderLeftColor: theme.primary,
        },
        quoteIcon: {
            marginBottom: 8,
            opacity: 0.8,
        },
        quoteText: {
            color: theme.text,
            fontSize: 16,
            fontStyle: 'italic',
            lineHeight: 24,
            marginBottom: 8,
        },
        quoteAuthor: {
            color: theme.textSecondary,
            fontSize: 14,
            textAlign: 'right',
            fontWeight: 'bold',
        },
        subtitle: {
            color: theme.textSecondary,
            marginBottom: 20,
            fontSize: 14,
        },
        section: {
            marginBottom: 24,
        },
        sectionHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
        },
        sectionTitle: {
            fontSize: 18,
            fontWeight: 'bold',
            color: theme.primary,
        },
        card: {
            padding: 12,
            borderRadius: 12,
            marginBottom: 10,
            borderLeftWidth: 4,
        },
        positiveCard: {
            backgroundColor: theme.success + '0D',
            borderLeftColor: theme.success,
        },
        negativeCard: {
            backgroundColor: theme.error + '0D',
            borderLeftColor: theme.error,
        },
        cardTitle: {
            fontWeight: 'bold',
            marginBottom: 8,
            fontSize: 14,
        },
        row: {
            flexDirection: 'row',
            marginBottom: 4,
        },
        label: {
            fontWeight: 'bold',
            color: theme.textSecondary,
            width: 60,
            fontSize: 13,
        },
        value: {
            color: theme.text,
            fontSize: 13,
            flex: 1,
            lineHeight: 18,
        },
    });
