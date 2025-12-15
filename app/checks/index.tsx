import { useEffect, useState } from 'react';

import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import CheckTutorialModal from '@/components/CheckTutorialModal';

import MagicCheckCard from '../../components/MagicCheckCard';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function MagicCheckListScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [checks, setChecks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tutorialVisible, setTutorialVisible] = useState(false);

    useEffect(() => {
        loadChecks();
    }, []);

    const loadChecks = async () => {
        setLoading(true);
        const data = await Database.getMagicChecks();
        setChecks(data);
        setLoading(false);
    };

    const deleteCheck = (id: number) => {
        Alert.alert('Delete', 'Void this check?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteMagicCheck(id);
                    loadChecks();
                },
            },
        ]);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Bank of the Universe</Text>
                <TouchableOpacity
                    onPress={() => setTutorialVisible(true)}
                    style={styles.backButton}
                >
                    <Ionicons name="information-circle-outline" size={24} color={theme.success} />
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                {checks.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="cash-outline" size={80} color={theme.success + '4D'} />
                        <Text style={styles.emptyTitle}>No Checks Issued</Text>
                        <Text style={styles.emptyDesc}>
                            Write yourself a check from the infinite abundance of the universe.
                        </Text>
                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={() => router.push('/checks/create' as any)}
                        >
                            <Text style={styles.startButtonText}>Write New Check</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={checks}
                        renderItem={({ item }) => (
                            <TouchableOpacity onLongPress={() => deleteCheck(item.id)}>
                                <MagicCheckCard
                                    payee={item.payee}
                                    amount={item.amount}
                                    memo={item.memo}
                                    date={item.date}
                                />
                            </TouchableOpacity>
                        )}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={{ paddingBottom: 100 }}
                    />
                )}
            </View>

            {checks.length > 0 && (
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => router.push('/checks/create' as any)}
                >
                    <Ionicons name="add" size={32} color={theme.background} />
                </TouchableOpacity>
            )}

            <CheckTutorialModal
                visible={tutorialVisible}
                onClose={() => setTutorialVisible(false)}
            />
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
        content: {
            flex: 1,
            padding: 20,
        },
        emptyContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: -50,
        },
        emptyTitle: {
            color: theme.text,
            fontSize: 22,
            fontWeight: 'bold',
            marginTop: 20,
        },
        emptyDesc: {
            color: theme.textSecondary,
            textAlign: 'center',
            marginTop: 10,
            maxWidth: 250,
        },
        startButton: {
            backgroundColor: theme.success,
            paddingHorizontal: 30,
            paddingVertical: 15,
            borderRadius: 30,
            marginTop: 30,
        },
        startButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        fab: {
            position: 'absolute',
            bottom: 30,
            right: 30,
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: theme.success,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 10,
        },
    });
