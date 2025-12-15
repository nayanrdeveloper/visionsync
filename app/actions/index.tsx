import { useEffect, useState } from 'react';

import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import ActionTutorialModal from '../../components/ActionTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function ActionsScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [actions, setActions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [newItem, setNewItem] = useState('');
    const [tutorialVisible, setTutorialVisible] = useState(false);

    useEffect(() => {
        loadActions();
    }, []);

    const loadActions = async () => {
        setLoading(true);
        const data = await Database.getActions();
        setActions(data);
        setLoading(false);
    };

    const handleAdd = async () => {
        if (!newItem.trim()) {
            return;
        }
        try {
            await Database.addAction(newItem.trim());
            setNewItem('');
            loadActions();
        } catch (e) {
            Alert.alert('Error', 'Could not add action.');
        }
    };

    const handleToggle = async (id: number, status: string) => {
        try {
            await Database.toggleAction(id, status);
            // Optimistic update locally for speed
            setActions((prev) =>
                prev.map((a) =>
                    a.id === id
                        ? { ...a, status: a.status === 'completed' ? 'pending' : 'completed' }
                        : a,
                ),
            );
        } catch (e) {
            console.error(e);
        }
    };

    const deleteAction = (id: number) => {
        Alert.alert('Delete', 'Remove this action?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteAction(id);
                    loadActions();
                },
            },
        ]);
    };

    const renderItem = ({ item }: { item: any }) => {
        const isDone = item.status === 'completed';
        return (
            <TouchableOpacity
                style={[styles.card, isDone && styles.cardDone]}
                onPress={() => handleToggle(item.id, item.status)}
                onLongPress={() => deleteAction(item.id)}
            >
                <View style={[styles.checkbox, isDone && styles.checkboxDone]}>
                    {isDone && <Ionicons name="checkmark" size={16} color="#FFF" />}
                </View>
                <Text style={[styles.cardText, isDone && styles.textDone]}>{item.title}</Text>
            </TouchableOpacity>
        );
    };

    // Calculate progress
    const completedCount = actions.filter((a) => a.status === 'completed').length;
    const totalCount = actions.length;
    const progress = totalCount === 0 ? 0 : completedCount / totalCount;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Action Planner</Text>
                <TouchableOpacity
                    onPress={() => setTutorialVisible(true)}
                    style={styles.backButton}
                >
                    <Ionicons name="information-circle-outline" size={24} color={theme.primary} />
                </TouchableOpacity>
            </View>

            <View style={styles.summaryContainer}>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryText}>Today's Progress</Text>
                    <Text style={styles.summaryCount}>
                        {completedCount}/{totalCount}
                    </Text>
                </View>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
                </View>
            </View>

            <FlatList
                data={actions}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>
                            No actions yet. What is one small step you can take today?
                        </Text>
                    </View>
                }
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
                style={styles.inputContainer}
            >
                <TextInput
                    style={styles.input}
                    placeholder="Add specific action..."
                    placeholderTextColor={theme.textSecondary}
                    value={newItem}
                    onChangeText={setNewItem}
                    onSubmitEditing={handleAdd}
                />
                <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                    <Ionicons name="arrow-up" size={24} color={theme.background} />
                </TouchableOpacity>
            </KeyboardAvoidingView>

            <ActionTutorialModal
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
        summaryContainer: {
            padding: 20,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '1A',
        },
        summaryRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 10,
        },
        summaryText: {
            color: theme.textSecondary,
            fontWeight: '600',
        },
        summaryCount: {
            color: theme.text,
            fontWeight: 'bold',
        },
        progressBarBg: {
            height: 6,
            backgroundColor: theme.surface,
            borderRadius: 3,
            overflow: 'hidden',
        },
        progressBarFill: {
            height: '100%',
            backgroundColor: theme.success,
        },
        listContent: {
            padding: 20,
            paddingBottom: 100,
        },
        card: {
            backgroundColor: theme.surface,
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        cardDone: {
            opacity: 0.6,
        },
        checkbox: {
            width: 24,
            height: 24,
            borderRadius: 12,
            borderWidth: 2,
            borderColor: theme.primary,
            marginRight: 16,
            justifyContent: 'center',
            alignItems: 'center',
        },
        checkboxDone: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        cardText: {
            color: theme.text,
            fontSize: 16,
            flex: 1,
        },
        textDone: {
            textDecorationLine: 'line-through',
            color: theme.textSecondary,
        },
        emptyContainer: {
            alignItems: 'center',
            padding: 40,
        },
        emptyText: {
            color: theme.textSecondary,
            textAlign: 'center',
            fontStyle: 'italic',
        },
        inputContainer: {
            padding: 20,
            backgroundColor: theme.surface,
            flexDirection: 'row',
            alignItems: 'center',
            borderTopWidth: 1,
            borderTopColor: theme.textSecondary + '1A',
        },
        input: {
            flex: 1,
            backgroundColor: theme.background,
            borderRadius: 25,
            paddingHorizontal: 20,
            paddingVertical: 12,
            color: theme.text,
            marginRight: 12,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
        },
        addButton: {
            width: 48,
            height: 48,
            borderRadius: 24,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
    });
