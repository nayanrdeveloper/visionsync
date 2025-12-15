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

import MagicCheckCard from '../../components/MagicCheckCard';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function CreateCheckScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [loading, setLoading] = useState(false);

    const [payee, setPayee] = useState('');
    const [amount, setAmount] = useState('');
    const [memo, setMemo] = useState('');
    const [date, setDate] = useState(new Date().toISOString()); // Default today

    const handleSave = async () => {
        if (!payee || !amount) {
            Alert.alert('Missing Info', 'Please fill in payee and amount.');
            return;
        }

        if (loading) return;
        setLoading(true);
        try {
            await Database.addMagicCheck({
                payee,
                amount,
                memo,
                date,
            });
            router.replace('/checks' as any);
        } catch (e) {
            Alert.alert('Error', 'Could not save check.');
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>New Magic Check</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
                keyboardVerticalOffset={20}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {/* Preview */}
                    <Text style={styles.label}>Preview</Text>
                    <MagicCheckCard
                        payee={payee || 'Your Name'}
                        amount={amount || '0.00'}
                        memo={memo || 'Abundance'}
                        date={date}
                    />

                    {/* Form */}
                    <View style={styles.form}>
                        <Text style={styles.label}>Pay to the Order of</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Your Name"
                            placeholderTextColor={theme.textSecondary}
                            value={payee}
                            onChangeText={setPayee}
                        />

                        <Text style={styles.label}>Amount ($)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. 10000"
                            placeholderTextColor={theme.textSecondary}
                            value={amount}
                            onChangeText={setAmount}
                            keyboardType="numeric"
                        />

                        <Text style={styles.label}>Memo (What is this for?)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Dream Vacation"
                            placeholderTextColor={theme.textSecondary}
                            value={memo}
                            onChangeText={setMemo}
                        />

                        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                            <Text style={styles.saveButtonText}>Sign & Issue Check</Text>
                        </TouchableOpacity>
                    </View>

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
        form: {
            marginTop: 20,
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
            marginBottom: 20,
        },
        saveButton: {
            backgroundColor: theme.success,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 18,
            borderRadius: 30,
            marginTop: 10,
        },
        saveButtonText: {
            color: '#FFF',
            fontWeight: 'bold',
            fontSize: 16,
        },
    });
