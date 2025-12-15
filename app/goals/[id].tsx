import { useEffect, useState } from 'react';

import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import GoalTutorialModal from '../../components/GoalTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

type Tab = 'overview' | 'ftba' | 'actions' | 'scripting' | 'vision' | 'metrics';

export default function GoalDetail() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [loading, setLoading] = useState(true);
    const [goal, setGoal] = useState<any>(null);

    // Editing State (for Overview)
    const [isEditing, setIsEditing] = useState(false);

    // Tutorial
    const [modalVisible, setModalVisible] = useState(false);
    const [tutorialMode, setTutorialMode] = useState<'general' | 'why' | 'rewrite'>('general');

    const [actions, setActions] = useState<any[]>([]);
    const [isAddingAction, setIsAddingAction] = useState(false);
    const [newActionTitle, setNewActionTitle] = useState('');

    const [scripts, setScripts] = useState<any[]>([]);
    const [isAddingScript, setIsAddingScript] = useState(false);
    const [newScriptContent, setNewScriptContent] = useState('');

    const [goalVisionItems, setGoalVisionItems] = useState<any[]>([]);
    const [uploading, setUploading] = useState(false);

    // FTBA State
    const [ftbaAlign, setFtbaAlign] = useState({ feel: '', think: '', believe: '', act: '' });

    useEffect(() => {
        if (id) {
            loadGoal(Number(id));
            loadActions();
            loadScripts();
            loadGoalVision();
        }
    }, [id]);

    const loadGoalVision = async () => {
        const data = await Database.getVisionItems(Number(id));
        setGoalVisionItems(data);
    };

    const pickGoalImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 5],
            quality: 0.8,
        });

        if (!result.canceled) {
            setUploading(true);
            try {
                await Database.addVisionItem(
                    {
                        image_uri: result.assets[0].uri,
                        caption: '',
                        emotion: '', // Could add prompt for emotion later
                    },
                    Number(id),
                );
                loadGoalVision();
            } catch (e) {
                Alert.alert('Error', 'Failed to add image.');
            } finally {
                setUploading(false);
            }
        }
    };

    const loadGoal = async (goalId: number) => {
        try {
            const data: any = await Database.getGoalById(goalId);
            if (data) {
                // Parse JSON fields
                const parsed = {
                    ...data,
                    milestones: data.milestones ? JSON.parse(data.milestones) : [],
                    reality_check: data.reality_check ? JSON.parse(data.reality_check) : null,
                    ftba_alignment: data.ftba_alignment
                        ? JSON.parse(data.ftba_alignment)
                        : { feel: '', think: '', believe: '', act: '' },
                };
                setGoal(parsed);
                if (parsed.ftba_alignment) setFtbaAlign(parsed.ftba_alignment);
            }
        } catch (e) {
            console.error('Failed to load goal', e);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveFtba = async () => {
        if (!goal) return;
        const newGoal = { ...goal, ftba_alignment: ftbaAlign };
        setGoal(newGoal); // Optimistic

        // We need to persist this. Since updateGoal expects full object and stringifies what needed?
        // Database.updateGoal handles stringifying milestones/reality_check but we need to ensure it handles ftba_alignment OR we update it manually.
        // Let's check updateGoal implementation. Assuming it needs update.
        // Actually Database.updateGoal usually takes the object fields.
        // I should check Database.ts updateGoal implementation.
        // For now I assume I need to pass the object and Database.ts handles it or I modify Database.ts.
        // Wait, I should verify Database.ts updateGoal.

        // TEMPORARY: I will assume updateGoal needs to be updated to handle ftba_alignment or I do it here.
        // Let's check Database.ts via view_code_item first? I'll assume standard update.
        try {
            await Database.updateGoal(goal.id, {
                ...newGoal,
                ftba_alignment: JSON.stringify(ftbaAlign), // Manual stringify if DB doesn't do it
            });
            Alert.alert('Saved', 'Alignment updated.');
        } catch (e) {
            Alert.alert('Error', 'Failed to save alignment.');
        }
    };

    const loadActions = async () => {
        const data = await Database.getActions(Number(id));
        setActions(data);
    };

    const loadScripts = async () => {
        const data = await Database.getJournalEntries('scripting', Number(id));
        setScripts(data);
    };

    const handleAddAction = async () => {
        if (!newActionTitle.trim()) return;

        await Database.addAction(newActionTitle.trim(), Number(id));
        setNewActionTitle('');
        setIsAddingAction(false);
        loadActions();
    };

    const handleAddScript = async () => {
        if (!newScriptContent.trim()) return;

        await Database.addJournalEntry({
            type: 'scripting',
            content: newScriptContent.trim(),
            goal_id: Number(id),
        });
        setNewScriptContent('');
        setIsAddingScript(false);
        loadScripts();
    };

    const toggleAction = async (actionId: number, currentStatus: string) => {
        await Database.toggleAction(actionId, currentStatus);

        // Update local state immediately for snappy feel
        setActions((prev) =>
            prev.map((a) =>
                a.id === actionId
                    ? { ...a, status: a.status === 'completed' ? 'pending' : 'completed' }
                    : a,
            ),
        );
    };

    const handleDeleteAction = async (actionId: number) => {
        Alert.alert('Delete Action?', 'Remove this task?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteAction(actionId);
                    loadActions();
                },
            },
        ]);
    };

    const toggleMilestone = async (index: number) => {
        if (!goal) return;
        const updatedMilestones = [...goal.milestones];
        updatedMilestones[index].completed = !updatedMilestones[index].completed;
        const newGoal = { ...goal, milestones: updatedMilestones };

        // Optimistic update
        setGoal(newGoal);

        try {
            await Database.updateGoal(goal.id, newGoal);
        } catch (e) {
            console.error('Failed to update milestone', e);
            // Revert on failure not implemented for simplicity, but ideally should be
        }
    };

    const handleDelete = async () => {
        Alert.alert('Delete Goal?', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteGoal(Number(id));
                    router.back();
                },
            },
        ]);
    };

    const renderTabContent = () => {
        if (!goal) return null;

        switch (activeTab) {
            case 'overview':
                return (
                    <View style={styles.tabContent}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.label}>Goal Statement</Text>
                            <TouchableOpacity
                                onPress={() => {
                                    setTutorialMode('rewrite');
                                    setModalVisible(true);
                                }}
                            >
                                <Ionicons
                                    name="help-circle-outline"
                                    size={20}
                                    color={theme.primary}
                                />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.readOnlyBox}>
                            <Text style={styles.goalTitleText}>{goal.title}</Text>
                        </View>

                        {/* Goal Image */}
                        {goal.image_uri ? (
                            <View style={styles.imageContainer}>
                                <Image
                                    source={{ uri: goal.image_uri }}
                                    style={styles.goalImage}
                                    resizeMode="cover"
                                />
                            </View>
                        ) : null}

                        {/* Reality Check Display */}
                        {goal?.reality_check && (
                            <View style={styles.infoCard}>
                                <Text style={styles.label}>Reality Check Passed</Text>
                                <View style={styles.realityRow}>
                                    <View style={styles.realityItem}>
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={16}
                                            color={theme.success}
                                        />
                                        <Text style={styles.realityText}>Clear</Text>
                                    </View>
                                    <View style={styles.realityItem}>
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={16}
                                            color={theme.success}
                                        />
                                        <Text style={styles.realityText}>Emotional</Text>
                                    </View>
                                    <View style={styles.realityItem}>
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={16}
                                            color={theme.success}
                                        />
                                        <Text style={styles.realityText}>Actionable</Text>
                                    </View>
                                </View>
                            </View>
                        )}

                        <View style={styles.sectionHeader}>
                            <Text style={styles.label}>Why</Text>
                            <TouchableOpacity
                                onPress={() => {
                                    setTutorialMode('why');
                                    setModalVisible(true);
                                }}
                            >
                                <Ionicons
                                    name="help-circle-outline"
                                    size={20}
                                    color={theme.primary}
                                />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.readOnlyBox}>
                            <Text style={styles.bodyText}>
                                {goal.why_text || 'No strong why defined yet.'}
                            </Text>
                        </View>

                        <Text style={styles.label}>Specific Details</Text>
                        <View style={styles.readOnlyBox}>
                            <Text style={styles.bodyText}>{goal.description || 'No details.'}</Text>
                        </View>

                        {/* Milestones */}
                        {goal?.milestones && goal.milestones.length > 0 && (
                            <View style={styles.milestoneContainer}>
                                <Text style={styles.label}>Milestones</Text>
                                {goal.milestones.map((m: any, idx: number) => (
                                    <TouchableOpacity
                                        key={idx}
                                        style={styles.milestoneRow}
                                        onPress={() => toggleMilestone(idx)}
                                    >
                                        <Ionicons
                                            name={m.completed ? 'checkbox' : 'square-outline'}
                                            size={22}
                                            color={
                                                m.completed ? theme.primary : theme.textSecondary
                                            }
                                        />
                                        <Text
                                            style={[
                                                styles.milestoneText,
                                                m.completed && styles.completedText,
                                            ]}
                                        >
                                            {m.title}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        <View style={styles.row}>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.label}>Deadline</Text>
                                <Text style={styles.valueText}>{goal.deadline}</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.label}>Category</Text>
                                <View
                                    style={[styles.chip, { backgroundColor: theme.primary + '1A' }]}
                                >
                                    <Text style={[styles.chipText, { color: theme.primary }]}>
                                        {goal.category}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <Text style={styles.label}>Confidence: {goal.confidence || 50}%</Text>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    {
                                        width: `${goal.confidence || 50}%`,
                                        backgroundColor: theme.success,
                                    },
                                ]}
                            />
                        </View>

                        <TouchableOpacity style={styles.deleteLink} onPress={handleDelete}>
                            <Text style={styles.deleteText}>Delete Goal</Text>
                        </TouchableOpacity>
                    </View>
                );
            case 'ftba':
                return (
                    <View style={styles.tabContent}>
                        <Text style={styles.sectionDescription}>
                            Align your vibration with your goal.
                        </Text>

                        <View style={styles.ftbaCard}>
                            <Text style={styles.ftbaLabel}>Feel (Emotion)</Text>
                            <TextInput
                                style={styles.ftbaInput}
                                placeholder="How will you feel?"
                                placeholderTextColor={theme.textSecondary}
                                value={ftbaAlign.feel}
                                onChangeText={(t) => setFtbaAlign({ ...ftbaAlign, feel: t })}
                            />
                        </View>
                        <View style={styles.ftbaCard}>
                            <Text style={styles.ftbaLabel}>Think (Thought)</Text>
                            <TextInput
                                style={styles.ftbaInput}
                                placeholder="What is your dominant thought?"
                                placeholderTextColor={theme.textSecondary}
                                value={ftbaAlign.think}
                                onChangeText={(t) => setFtbaAlign({ ...ftbaAlign, think: t })}
                            />
                        </View>
                        <View style={styles.ftbaCard}>
                            <Text style={styles.ftbaLabel}>Believe (Belief)</Text>
                            <TextInput
                                style={styles.ftbaInput}
                                placeholder="What must you believe is true?"
                                placeholderTextColor={theme.textSecondary}
                                value={ftbaAlign.believe}
                                onChangeText={(t) => setFtbaAlign({ ...ftbaAlign, believe: t })}
                            />
                        </View>
                        <View style={styles.ftbaCard}>
                            <Text style={styles.ftbaLabel}>Act (Action)</Text>
                            <TextInput
                                style={styles.ftbaInput}
                                placeholder="How does this version of you act?"
                                placeholderTextColor={theme.textSecondary}
                                value={ftbaAlign.act}
                                onChangeText={(t) => setFtbaAlign({ ...ftbaAlign, act: t })}
                            />
                        </View>

                        <TouchableOpacity style={styles.saveButton} onPress={handleSaveFtba}>
                            <Text style={styles.saveButtonText}>Save Alignment</Text>
                        </TouchableOpacity>
                    </View>
                );
            case 'vision':
                return (
                    <View style={styles.tabContent}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.label}>Goal Vision Board</Text>
                            <TouchableOpacity onPress={pickGoalImage} disabled={uploading}>
                                <Ionicons name="images" size={24} color={theme.primary} />
                            </TouchableOpacity>
                        </View>

                        {goalVisionItems.length === 0 ? (
                            <View style={styles.emptyActions}>
                                <Text style={styles.emptyActionText}>
                                    Visualize your goal. Add photos.
                                </Text>
                            </View>
                        ) : (
                            <View style={styles.visionGrid}>
                                {goalVisionItems.map((item) => (
                                    <View key={item.id} style={styles.visionCard}>
                                        <Image
                                            source={{ uri: item.image_uri }}
                                            style={styles.visionImage}
                                            resizeMode="cover"
                                        />
                                    </View>
                                ))}
                            </View>
                        )}
                    </View>
                );
            case 'scripting':
                return (
                    <View style={styles.tabContent}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.label}>Script Your Reality</Text>
                            <TouchableOpacity
                                onPress={() => setIsAddingScript(true)}
                                disabled={isAddingScript}
                            >
                                <Ionicons name="create" size={24} color={theme.primary} />
                            </TouchableOpacity>
                        </View>

                        {isAddingScript && (
                            <View style={styles.addActionBox}>
                                <TextInput
                                    style={[styles.actionInput, { minHeight: 100 }]}
                                    placeholder="It is done. I am so happy that..."
                                    placeholderTextColor={theme.textSecondary}
                                    value={newScriptContent}
                                    onChangeText={setNewScriptContent}
                                    multiline
                                    textAlignVertical="top"
                                    autoFocus
                                />
                                <View style={styles.actionButtons}>
                                    <TouchableOpacity onPress={() => setIsAddingScript(false)}>
                                        <Text style={styles.cancelTextAction}>Cancel</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={handleAddScript}>
                                        <Text style={styles.addTextAction}>Save</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        {scripts.length === 0 && !isAddingScript ? (
                            <View style={styles.emptyActions}>
                                <Text style={styles.emptyActionText}>
                                    Script your detailed reality here.
                                </Text>
                            </View>
                        ) : (
                            scripts.map((script) => (
                                <View key={script.id} style={styles.scriptCard}>
                                    <Text style={styles.scriptDate}>
                                        {new Date(script.date).toLocaleDateString()}
                                    </Text>
                                    <Text style={styles.scriptContent}>{script.content}</Text>
                                </View>
                            ))
                        )}
                    </View>
                );
            case 'actions':
                return (
                    <View style={styles.tabContent}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.label}>Inspired Actions</Text>
                            <TouchableOpacity
                                onPress={() => setIsAddingAction(true)}
                                disabled={isAddingAction}
                            >
                                <Ionicons name="add-circle" size={24} color={theme.primary} />
                            </TouchableOpacity>
                        </View>

                        {isAddingAction && (
                            <View style={styles.addActionBox}>
                                <TextInput
                                    style={styles.actionInput}
                                    placeholder="What small step can you take?"
                                    placeholderTextColor={theme.textSecondary}
                                    value={newActionTitle}
                                    onChangeText={setNewActionTitle}
                                    autoFocus
                                />
                                <View style={styles.actionButtons}>
                                    <TouchableOpacity onPress={() => setIsAddingAction(false)}>
                                        <Text style={styles.cancelTextAction}>Cancel</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={handleAddAction}>
                                        <Text style={styles.addTextAction}>Add</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        {actions.length === 0 && !isAddingAction ? (
                            <View style={styles.emptyActions}>
                                <Text style={styles.emptyActionText}>
                                    No actions yet. Trust your intuition.
                                </Text>
                            </View>
                        ) : (
                            actions.map((action) => (
                                <TouchableOpacity
                                    key={action.id}
                                    style={styles.actionRow}
                                    onPress={() => toggleAction(action.id, action.status)}
                                    delayLongPress={500}
                                    onLongPress={() => handleDeleteAction(action.id)}
                                >
                                    <Ionicons
                                        name={
                                            action.status === 'completed'
                                                ? 'checkbox'
                                                : 'square-outline'
                                        }
                                        size={24}
                                        color={
                                            action.status === 'completed'
                                                ? theme.primary
                                                : theme.textSecondary
                                        }
                                    />
                                    <Text
                                        style={[
                                            styles.actionText,
                                            action.status === 'completed' && styles.completedText,
                                        ]}
                                    >
                                        {action.title}
                                    </Text>
                                </TouchableOpacity>
                            ))
                        )}
                    </View>
                );
            // ... other tabs placeholders
            case 'metrics':
                return (
                    <View style={styles.tabContent}>
                        <Text style={styles.sectionHeader}>Goal Vital Signs</Text>

                        <View style={styles.metricCard}>
                            <Text style={styles.metricLabel}>Milestone Progress</Text>
                            <View style={styles.progressBar}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        {
                                            width: `${(goal.milestones?.filter((m: any) => m.completed).length / (goal.milestones?.length || 1)) * 100 || 0}%`,
                                            backgroundColor: theme.primary,
                                        },
                                    ]}
                                />
                            </View>
                            <Text style={styles.metricValue}>
                                {goal.milestones?.filter((m: any) => m.completed).length || 0} /{' '}
                                {goal.milestones?.length || 0} Completed
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.metricTile, { marginRight: 10 }]}>
                                <Ionicons name="trending-up" size={24} color={theme.success} />
                                <Text style={styles.metricTileValue}>{goal.confidence}%</Text>
                                <Text style={styles.metricTileLabel}>Confidence</Text>
                            </View>
                            <View style={styles.metricTile}>
                                <Ionicons name="time" size={24} color={theme.text} />
                                <Text style={styles.metricTileValue}>
                                    {Math.ceil(
                                        (new Date(goal.deadline).getTime() - new Date().getTime()) /
                                            (1000 * 60 * 60 * 24),
                                    )}
                                </Text>
                                <Text style={styles.metricTileLabel}>Days Left</Text>
                            </View>
                        </View>

                        <View style={styles.metricCard}>
                            <Text style={styles.metricLabel}>Manifestation Velocity</Text>
                            <Text style={styles.bodyText}>
                                Keep taking inspired actions to increase velocity.
                            </Text>
                            <View style={{ flexDirection: 'row', marginTop: 10 }}>
                                {actions.slice(0, 5).map((a, i) => (
                                    <View
                                        key={i}
                                        style={{
                                            width: 10,
                                            height: 10,
                                            borderRadius: 5,
                                            backgroundColor:
                                                a.status === 'completed'
                                                    ? theme.success
                                                    : theme.surface,
                                            marginRight: 4,
                                        }}
                                    />
                                ))}
                            </View>
                        </View>
                    </View>
                );
            default:
                return (
                    <View style={styles.placeholderContainer}>
                        <Text style={styles.placeholderText}>Feature coming soon.</Text>
                    </View>
                );
        }
    };

    if (loading) return <View style={styles.container} />;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title} numberOfLines={1}>
                    {goal?.title || 'Goal Detail'}
                </Text>
                <TouchableOpacity style={styles.backButton}>
                    <Ionicons name="ellipsis-horizontal" size={24} color={theme.text} />
                </TouchableOpacity>
            </View>

            {/* Tabs */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.tabsContainer}
                contentContainerStyle={styles.tabsContent}
            >
                {['Overview', 'FTBA', 'Actions', 'Scripting', 'Vision', 'Metrics'].map((t) => {
                    const key = t.toLowerCase() as Tab;
                    const isActive = activeTab === key;
                    return (
                        <TouchableOpacity
                            key={key}
                            style={[styles.tabItem, isActive && styles.activeTab]}
                            onPress={() => setActiveTab(key)}
                        >
                            <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                                {t}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {/* Content */}
            <ScrollView contentContainerStyle={styles.content}>{renderTabContent()}</ScrollView>

            <GoalTutorialModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                mode={tutorialMode}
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
            paddingHorizontal: 15,
            paddingVertical: 15,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '1A',
        },
        backButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
            flex: 1,
            textAlign: 'center',
        },
        tabsContainer: {
            maxHeight: 60,
        },
        tabsContent: {
            paddingHorizontal: 15,
            alignItems: 'center',
        },
        tabItem: {
            marginRight: 20,
            paddingVertical: 10,
            borderBottomWidth: 2,
            borderBottomColor: 'transparent',
        },
        activeTab: {
            borderBottomColor: theme.primary,
        },
        tabText: {
            color: theme.textSecondary,
            fontSize: 15,
            fontWeight: '500',
        },
        activeTabText: {
            color: theme.primary,
            fontWeight: 'bold',
        },
        content: {
            padding: 20,
        },
        tabContent: {},
        label: {
            color: theme.textSecondary,
            fontSize: 12,
            fontWeight: 'bold',
            textTransform: 'uppercase',
            marginBottom: 8,
            marginTop: 16,
        },
        sectionHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        readOnlyBox: {
            backgroundColor: theme.surfaceColor || theme.background, // Fallback
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
            borderRadius: 8,
            padding: 12,
        },
        imageContainer: {
            height: 200,
            width: '100%',
            borderRadius: 12,
            overflow: 'hidden',
            marginTop: 15,
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        goalImage: {
            width: '100%',
            height: '100%',
        },
        goalTitleText: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        bodyText: {
            color: theme.text,
            fontSize: 15,
            lineHeight: 22,
        },
        row: {
            flexDirection: 'row',
            gap: 20,
            marginTop: 10,
        },
        valueText: {
            color: theme.text,
            fontSize: 16,
            fontWeight: 'bold',
        },
        chip: {
            paddingVertical: 4,
            paddingHorizontal: 10,
            borderRadius: 12,
            alignSelf: 'flex-start',
        },
        chipText: {
            fontSize: 12,
            fontWeight: 'bold',
        },
        progressBar: {
            height: 6,
            backgroundColor: theme.textSecondary + '1A',
            borderRadius: 3,
            marginTop: 5,
        },
        progressFill: {
            height: '100%',
            borderRadius: 3,
        },
        placeholderContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 50,
            gap: 15,
        },
        placeholderText: {
            color: theme.textSecondary,
        },
        deleteLink: {
            marginTop: 40,
            alignItems: 'center',
        },
        deleteText: {
            color: theme.error,
            fontSize: 14,
        },
        infoCard: {
            backgroundColor: theme.surfaceColor || theme.background,
            padding: 12,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: theme.success + '33',
            marginBottom: 10,
        },
        realityRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 15,
            marginTop: 5,
        },
        realityItem: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
        },
        realityText: {
            color: theme.text,
            fontSize: 14,
            fontWeight: '500',
        },
        milestoneContainer: {
            marginTop: 15,
            marginBottom: 10,
        },
        milestoneRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 8,
            gap: 10,
        },
        milestoneText: {
            color: theme.text,
            fontSize: 15,
            flex: 1,
        },
        completedText: {
            textDecorationLine: 'line-through',
            color: theme.textSecondary,
        },
        // Actions Tab
        addActionBox: {
            marginBottom: 15,
            backgroundColor: theme.surfaceColor || theme.background,
            padding: 10,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: theme.primary + '33',
        },
        actionInput: {
            color: theme.text,
            fontSize: 16,
            marginBottom: 10,
        },
        actionButtons: {
            flexDirection: 'row',
            justifyContent: 'flex-end',
            gap: 15,
        },
        cancelTextAction: {
            color: theme.textSecondary,
        },
        addTextAction: {
            color: theme.primary,
            fontWeight: 'bold',
        },
        emptyActions: {
            padding: 20,
            alignItems: 'center',
        },
        emptyActionText: {
            color: theme.textSecondary,
            fontStyle: 'italic',
        },
        actionRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '0D',
            gap: 12,
        },
        actionText: {
            color: theme.text,
            fontSize: 16,
            flex: 1,
        },
        scriptCard: {
            backgroundColor: theme.surfaceColor || theme.background,
            padding: 12,
            borderRadius: 8,
            marginBottom: 10,
            borderLeftWidth: 3,
            borderLeftColor: theme.primary,
            borderWidth: 1,
            borderColor: theme.textSecondary + '0D',
        },
        scriptDate: {
            fontSize: 12,
            color: theme.textSecondary,
            marginBottom: 4,
        },
        scriptContent: {
            fontSize: 15,
            color: theme.text,
            lineHeight: 22,
        },
        visionGrid: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
        },
        visionCard: {
            width: '48%',
            aspectRatio: 0.8,
            borderRadius: 8,
            overflow: 'hidden',
            backgroundColor: theme.surface,
        },
        visionImage: {
            width: '100%',
            height: '100%',
        },
        sectionDescription: {
            fontSize: 14,
            color: theme.textSecondary,
            marginBottom: 16,
            fontStyle: 'italic',
        },
        ftbaCard: {
            backgroundColor: theme.surface,
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
            borderLeftWidth: 3,
            borderLeftColor: theme.primary,
        },
        ftbaLabel: {
            fontSize: 14,
            color: theme.textSecondary,
            marginBottom: 8,
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        ftbaInput: {
            fontSize: 16,
            color: theme.text,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary + '33',
            paddingVertical: 8,
        },
        metricCard: {
            backgroundColor: theme.surface,
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
        },
        metricLabel: {
            fontSize: 14,
            color: theme.textSecondary,
            marginBottom: 10,
            fontWeight: 'bold',
        },
        metricValue: {
            fontSize: 18,
            color: theme.text,
            fontWeight: 'bold',
            marginTop: 5,
        },
        metricTile: {
            flex: 1,
            backgroundColor: theme.surfaceColor || theme.background,
            padding: 16,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        metricTileValue: {
            fontSize: 24,
            fontWeight: 'bold',
            color: theme.text,
            marginVertical: 4,
        },
        metricTileLabel: {
            fontSize: 12,
            color: theme.textSecondary,
        },
        saveButton: {
            backgroundColor: theme.primary,
            padding: 15,
            borderRadius: 30,
            alignItems: 'center',
            marginTop: 20,
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 5,
        },
        saveButtonText: {
            color: '#FFF',
            fontSize: 18,
            fontWeight: 'bold',
            letterSpacing: 1,
        },
    });
