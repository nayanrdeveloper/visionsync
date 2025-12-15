import { useEffect, useState } from 'react';

import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import GoalCard from '../../components/GoalCard';
import GoalTutorialModal from '../../components/GoalTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function GoalsList() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);
    const [activeTab, setActiveTab] = useState<'active' | 'manifested'>('active');
    const [goals, setGoals] = useState<any[]>([]);
    const [showTutorial, setShowTutorial] = useState(false);

    useEffect(() => {
        loadGoals();
    }, [activeTab]);

    // Add listener to refresh when focusing tab
    // Actually simpler to just rely on useEffect for now, or useFocusEffect if navigation doesn't unmount
    // But since it's a tab, it stays mounted.
    // I should add useFocusEffect from expo-router/hooks? Or just rely on it refreshing when we navigate?
    // Let's add a simple refresh button or useFocusEffect later if needed. For now simple load.

    const loadGoals = async () => {
        const data = await Database.getGoals(activeTab);
        setGoals(data);
    };

    const handleStatusChange = async (
        id: number,
        newStatus: 'active' | 'manifested' | 'archived',
    ) => {
        await Database.updateGoalStatus(id, newStatus);
        loadGoals(); // Refresh
        if (newStatus === 'manifested') {
            Alert.alert(
                'Congratulations! 🎉',
                "You've manifested this goal. It has been moved to your Manifested list.",
            );
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <View style={{ width: 32 }} />
                <Text style={styles.title}>Your Goals</Text>
                <TouchableOpacity style={styles.helpButton} onPress={() => setShowTutorial(true)}>
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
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
                <TouchableOpacity style={[styles.tab]} onPress={loadGoals}>
                    <Ionicons name="refresh" size={16} color={theme.textSecondary} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={goals}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <GoalCard
                        {...item}
                        onPress={() =>
                            router.push({ pathname: '/goals/[id]', params: { id: item.id } } as any)
                        }
                        onStatusChange={(status) => handleStatusChange(item.id, status)}
                    />
                )}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="flag-outline" size={64} color={theme.textSecondary} />
                        <Text style={styles.emptyText}>No {activeTab} goals yet.</Text>
                    </View>
                }
            />

            <TouchableOpacity style={styles.fab} onPress={() => router.push('/goals/create')}>
                <Ionicons name="add" size={32} color={theme.background} />
            </TouchableOpacity>

            <GoalTutorialModal visible={showTutorial} onClose={() => setShowTutorial(false)} />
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
            borderBottomColor: theme.textSecondary + '0D',
        },
        title: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        helpButton: { padding: 8 },
        tabs: {
            flexDirection: 'row',
            paddingHorizontal: 20,
            paddingVertical: 16,
            alignItems: 'center',
        },
        tab: {
            marginRight: 20,
            paddingBottom: 8,
        },
        activeTab: {
            borderBottomWidth: 2,
            borderBottomColor: theme.primary,
        },
        tabText: {
            color: theme.textSecondary,
            fontSize: 16,
            fontWeight: '500',
        },
        activeTabText: {
            color: theme.text,
            fontWeight: 'bold',
        },
        listContent: {
            padding: 20,
            paddingBottom: 100,
        },
        emptyContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 50,
        },
        emptyText: {
            color: theme.textSecondary,
            marginTop: 16,
            fontSize: 16,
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
            shadowRadius: 8,
            elevation: 10,
        },
    });
