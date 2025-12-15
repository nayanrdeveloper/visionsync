import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type GoalCardProps = {
    title: string;
    description: string;
    deadline: string;
    category: string;
    status: 'active' | 'manifested' | 'archived';
    onPress: () => void;
    onStatusChange: (newStatus: 'active' | 'manifested' | 'archived') => void;
};

export default function GoalCard({
    title,
    description,
    deadline,
    category,
    status,
    onPress,
    onStatusChange,
}: GoalCardProps) {
    const theme = useTheme();
    const styles = getStyles(theme);
    const isManifested = status === 'manifested';

    return (
        <TouchableOpacity
            style={[styles.container, isManifested && styles.manifestedContainer]}
            onPress={onPress}
        >
            <View style={styles.header}>
                <View style={styles.categoryBadge}>
                    <Ionicons name="briefcase-outline" size={14} color={theme.textSecondary} />
                    {/* Placeholder icon, could map category to icon */}
                    <Text style={styles.categoryText}>{category || 'Goal'}</Text>
                </View>
                {isManifested ? (
                    <View style={styles.manifestedBadge}>
                        <Ionicons name="sparkles" size={12} color="#000" />
                        <Text style={styles.manifestedText}>MANIFESTED</Text>
                    </View>
                ) : (
                    <Text style={styles.deadline}>{new Date(deadline).toLocaleDateString()}</Text>
                )}
            </View>

            <Text style={styles.title} numberOfLines={2}>
                {title}
            </Text>
            {description ? (
                <Text style={styles.description} numberOfLines={2}>
                    {description}
                </Text>
            ) : null}

            <View style={styles.footer}>
                {!isManifested && (
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => onStatusChange('manifested')}
                    >
                        <Ionicons name="checkmark-circle-outline" size={20} color={theme.success} />
                        <Text style={[styles.actionText, { color: theme.success }]}>
                            Manifested
                        </Text>
                    </TouchableOpacity>
                )}
                <View style={{ flex: 1 }} />
                <TouchableOpacity onPress={() => onStatusChange('archived')}>
                    <Ionicons name="archive-outline" size={20} color={theme.textSecondary} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: theme.textSecondary + '0D',
        },
        manifestedContainer: {
            borderColor: theme.primary,
            backgroundColor: theme.primary + '0D',
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
        },
        categoryBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.textSecondary + '1A',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
        },
        categoryText: {
            fontSize: 12,
            color: theme.textSecondary,
            marginLeft: 4,
            textTransform: 'capitalize',
        },
        deadline: {
            fontSize: 12,
            color: theme.textSecondary,
            fontWeight: 'bold',
        },
        manifestedBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.primary,
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 8,
        },
        manifestedText: {
            fontSize: 10,
            fontWeight: 'bold',
            color: theme.background, // Contrast against primary
            marginLeft: 4,
        },
        title: {
            fontSize: 16,
            fontWeight: 'bold',
            color: theme.text,
            marginBottom: 8,
            lineHeight: 22,
        },
        description: {
            fontSize: 14,
            color: theme.textSecondary,
            marginBottom: 12,
        },
        footer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 8,
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: theme.textSecondary + '1A',
        },
        actionButton: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        actionText: {
            fontSize: 12,
            fontWeight: 'bold',
            marginLeft: 4,
        },
    });
