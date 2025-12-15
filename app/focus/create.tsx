import { useState } from 'react';

import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function CreateFocusWheelScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1 = Setup, 2 = Statements

    // Data
    const [negativeThought, setNegativeThought] = useState('');
    const [positiveGoal, setPositiveGoal] = useState('');
    const [statements, setStatements] = useState<string[]>(Array(12).fill(''));

    const handleSave = async () => {
        if (loading) return;
        setLoading(true);
        try {
            await Database.addFocusWheel({
                negative_thought: negativeThought,
                positive_goal: positiveGoal,
                statements: statements.filter((s) => s.trim().length > 0),
            });
            // We need to trigger reload on prev screen, handled by router replacement usually or listener
            // For now simple push back
            router.replace('/focus' as any);
        } catch (e) {
            Alert.alert('Error', 'Could not save wheel.');
            setLoading(false);
        }
    };

    const updateStatement = (index: number, text: string) => {
        const newStatements = [...statements];
        newStatements[index] = text;
        setStatements(newStatements);
    };

    const renderSetup = () => (
        <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Contrast & Desire</Text>

            <Text style={styles.label}>What is bothering you? (Center)</Text>
            <TextInput
                style={[styles.input, { borderColor: theme.error + '66' }]}
                placeholder="e.g. usage bills are piling up..."
                placeholderTextColor={theme.textSecondary}
                value={negativeThought}
                onChangeText={setNegativeThought}
                multiline
            />

            <Text style={styles.label}>What do you WANT to feel? (Goal)</Text>
            <TextInput
                style={[styles.input, { borderColor: theme.success + '66' }]}
                placeholder="e.g. Financial ease and abundance..."
                placeholderTextColor={theme.textSecondary}
                value={positiveGoal}
                onChangeText={setPositiveGoal}
                multiline
            />

            <TouchableOpacity
                style={[
                    styles.nextButton,
                    (!negativeThought || !positiveGoal) && styles.disabledButton,
                ]}
                onPress={() => {
                    if (negativeThought && positiveGoal) setStep(2);
                }}
                disabled={!negativeThought || !positiveGoal}
            >
                <Text style={styles.nextButtonText}>Start the Wheel</Text>
                <Ionicons name="arrow-forward" size={20} color={theme.background} />
            </TouchableOpacity>
        </View>
    );

    const renderStatements = () => (
        <View style={styles.stepContent}>
            <View style={styles.contextHeader}>
                <Text style={styles.contextNegative}>🚫 {negativeThought}</Text>
                <Ionicons name="arrow-down" size={16} color={theme.textSecondary} />
                <Text style={styles.contextPositive}>✨ {positiveGoal}</Text>
            </View>

            <Text style={styles.instruction}>
                Find 12 thoughts that feel slightly better than the last. Bridge the gap.
            </Text>

            {statements.map((stmt, index) => (
                <View key={index} style={styles.inputRow}>
                    <Text style={styles.indexLabel}>{index + 1}.</Text>
                    <TextInput
                        style={styles.statementInput}
                        placeholder={index === 0 ? "It's possible that..." : 'And...'}
                        placeholderTextColor={theme.textSecondary + '80'}
                        value={stmt}
                        onChangeText={(t) => updateStatement(index, t)}
                    />
                </View>
            ))}

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Complete Focus Wheel</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => (step === 1 ? router.back() : setStep(1))}
                    style={styles.backButton}
                >
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>New Focus Wheel</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
                keyboardVerticalOffset={20}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {step === 1 ? renderSetup() : renderStatements()}
                    <View style={{ height: 40 }} />
                </ScrollView>
            </KeyboardAvoidingView>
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
            fontSize: 18,
            fontWeight: 'bold',
        },
        scrollContent: {
            padding: 20,
        },
        stepContent: {
            flex: 1,
        },
        stepTitle: {
            fontSize: 22,
            fontWeight: 'bold',
            color: theme.primary,
            marginBottom: 20,
        },
        label: {
            color: theme.textSecondary,
            marginBottom: 8,
            fontWeight: '600',
        },
        input: {
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 12,
            padding: 16,
            color: theme.text,
            marginBottom: 25,
            minHeight: 80,
            textAlignVertical: 'top',
        },
        nextButton: {
            backgroundColor: theme.primary,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 18,
            borderRadius: 30,
            marginTop: 20,
            gap: 8,
        },
        disabledButton: {
            opacity: 0.5,
        },
        nextButtonText: {
            color: theme.background,
            fontWeight: 'bold',
            fontSize: 16,
        },
        // Statements Step
        contextHeader: {
            backgroundColor: theme.surface,
            padding: 16,
            borderRadius: 12,
            marginBottom: 20,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        contextNegative: {
            color: theme.error,
            fontWeight: '500',
            marginBottom: 4,
        },
        contextPositive: {
            color: theme.success,
            fontWeight: 'bold',
            marginTop: 4,
            fontSize: 16,
        },
        instruction: {
            color: theme.textSecondary,
            marginBottom: 20,
            fontStyle: 'italic',
        },
        inputRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
        },
        indexLabel: {
            width: 30,
            color: theme.textSecondary,
            fontWeight: 'bold',
        },
        statementInput: {
            flex: 1,
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 8,
            padding: 12,
            color: theme.text,
        },
        saveButton: {
            backgroundColor: theme.success,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 18,
            borderRadius: 30,
            marginTop: 30,
        },
        saveButtonText: {
            color: '#FFF',
            fontWeight: 'bold',
            fontSize: 16,
        },
    });
