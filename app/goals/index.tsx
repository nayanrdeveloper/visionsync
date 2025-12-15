import { useEffect, useState } from 'react';

import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function GoalsScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [activeTab, setActiveTab] = useState<'active' | 'manifested'>('active');
    const [goals, setGoals] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadGoals();
    }, [activeTab]);

    const loadGoals = async () => {
        setLoading(true);
        try {
            const data = await Database.getGoals(activeTab);
            setGoals(data || []);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const getDaysLeft = (deadline: string) => {
        const today = new Date();
        const due = new Date(deadline);
        const diffTime = due.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays < 0) return 'Overdue';
        if (diffDays === 0) return 'Due Today';
        return `${diffDays} Days Left`;
    };

    const countCompletedMilestones = (milestonesJson: string) => {
        try {
            const milestones = JSON.parse(milestonesJson || '[]');
            if (!Array.isArray(milestones) || milestones.length === 0) return 0;
            const completed = milestones.filter((m: any) => m.completed).length;
            return Math.round((completed / milestones.length) * 100);
        } catch {
            return 0;
        }
    };

    const renderItem = ({ item }: { item: any }) => {
        const progress = countCompletedMilestones(item.milestones);

        return (
            <TouchableOpacity
                style={styles.card}
                onPress={() => router.push(`/goals/${item.id}` as any)}
            >
                <View style={styles.cardHeader}>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>{item.category || 'General'}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
                </View>

                <Text style={styles.cardTitle}>{item.title}</Text>

                <View style={styles.cardFooter}>
                    <View style={styles.metaItem}>
                        <Ionicons name="calendar-outline" size={14} color={theme.textSecondary} />
                        <Text style={styles.metaText}>{getDaysLeft(item.deadline)}</Text>
                    </View>

                    {progress > 0 && (
                        <View style={styles.metaItem}>
                            <Ionicons
                                name="checkmark-circle-outline"
                                size={14}
                                color={theme.success}
                            />
                            <Text style={[styles.metaText, { color: theme.success }]}>
                                {progress}% Done
                            </Text>
                        </View>
                    )}
                </View>

                {/* Progress Bar */}
                <View style={styles.progressBarBg}>
                    <View
                        style={[
                            styles.progressBarFill,
                            {
                                width: `${progress}%`,
                                backgroundColor: progress === 100 ? theme.success : theme.primary,
                            },
                        ]}
                    />
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>My Goals</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'active' && styles.activeTab]}
                    onPress={() => setActiveTab('active')}
                >
                    <Text style={[styles.tabText, activeTab === 'active' && styles.activeTabText]}>
                        Active
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'manifested' && styles.activeTab]}
                    onPress={() => setActiveTab('manifested')}
                >
                    <Text
                        style={[styles.tabText, activeTab === 'manifested' && styles.activeTabText]}
                    >
                        Manifested
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            <FlatList
                data={goals}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={loadGoals}
                        tintColor={theme.primary}
                    />
                }
                ListEmptyComponent={
                    !loading ? (
                        <View style={styles.emptyContainer}>
                            <Ionicons
                                name="flag-outline"
                                size={60}
                                color={theme.textSecondary + '4D'}
                            />
                            <Text style={styles.emptyText}>No {activeTab} goals found.</Text>
                            <Text style={styles.emptySubtext}>
                                "A goal without a plan is just a wish."
                            </Text>
                        </View>
                    ) : null
                }
            />

            {/* FAB */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/goals/create' as any)}
            >
                <Ionicons name="add" size={32} color={theme.background} />
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            paddingVertical: 15,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '1A',
        },
        backButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        tabContainer: {
            flexDirection: 'row',
            padding: 20,
            gap: 10,
        },
        tab: {
            flex: 1,
            paddingVertical: 10,
            alignItems: 'center',
            borderRadius: 20,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
        },
        activeTab: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        tabText: {
            color: theme.textSecondary,
            fontWeight: '600',
        },
        activeTabText: {
            color: theme.background,
            fontWeight: 'bold',
        },
        listContent: {
            paddingHorizontal: 20,
            paddingBottom: 100,
        },
        card: {
            backgroundColor: theme.surface,
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 3,
        },
        cardHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 10,
        },
        categoryBadge: {
            backgroundColor: theme.primary + '1A',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
        },
        categoryText: {
            color: theme.primary,
            fontSize: 12,
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        cardTitle: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
            marginBottom: 12,
            lineHeight: 24,
        },
        cardFooter: {
            flexDirection: 'row',
            gap: 16,
            marginBottom: 12,
        },
        metaItem: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
        },
        metaText: {
            color: theme.textSecondary,
            fontSize: 13,
            fontWeight: '500',
        },
        progressBarBg: {
            height: 6,
            backgroundColor: theme.background,
            borderRadius: 3,
            overflow: 'hidden',
        },
        progressBarFill: {
            height: '100%',
            borderRadius: 3,
        },
        emptyContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: 80,
        },
        emptyText: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
            marginTop: 20,
        },
        emptySubtext: {
            color: theme.textSecondary,
            marginTop: 8,
            fontStyle: 'italic',
        },
        fab: {
            position: 'absolute',
            bottom: 30,
            right: 30,
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 6,
        },
    });
