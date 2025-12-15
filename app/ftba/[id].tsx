import { useEffect, useState } from 'react';

import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import FTBAInputCard from '../../components/FTBAInputCard';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function FTBADetail() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);
    const [loading, setLoading] = useState(true);

    // State for inputs
    const [feel, setFeel] = useState('');
    const [emotion, setEmotion] = useState('');
    const [think, setThink] = useState('');
    const [believe, setBelieve] = useState('');
    const [act, setAct] = useState('');

    useEffect(() => {
        if (id) {
            loadEntry(Number(id));
        }
    }, [id]);

    const loadEntry = async (entryId: number) => {
        const entry: any = await Database.getEntryById(entryId);
        if (entry) {
            setFeel(entry.feel_text);
            setEmotion(entry.feel_emotion);
            setThink(entry.think);
            setBelieve(entry.believe);
            setAct(entry.act);
        }
        setLoading(false);
    };

    const handleUpdate = async () => {
        try {
            await Database.updateEntry(Number(id), {
                feel_emotion: emotion,
                feel_text: feel,
                think,
                believe,
                act,
            });
            Alert.alert('Updated!', 'Your entry has been updated.', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        } catch (e) {
            Alert.alert('Error', 'Could not update entry.');
        }
    };

    const handleDelete = async () => {
        Alert.alert('Delete Entry?', 'Are you sure you want to remove this memory?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteEntry(Number(id));
                    router.back();
                },
            },
        ]);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>Edit Entry</Text>
                <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
                    <Ionicons name="trash-outline" size={24} color={theme.error} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <FTBAInputCard
                    type="feel"
                    value={feel}
                    onChange={setFeel}
                    index={0}
                    placeholder="I feel..."
                    emotion={emotion}
                    onEmotionChange={setEmotion}
                />

                <FTBAInputCard
                    type="think"
                    value={think}
                    onChange={setThink}
                    index={1}
                    placeholder="I think..."
                />

                <FTBAInputCard
                    type="believe"
                    value={believe}
                    onChange={setBelieve}
                    index={2}
                    placeholder="I believe..."
                />

                <FTBAInputCard
                    type="act"
                    value={act}
                    onChange={setAct}
                    index={3}
                    placeholder="I acted..."
                />

                <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}>
                    <Text style={styles.saveText}>Update Entry</Text>
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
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
        backButton: {
            padding: 8,
        },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        deleteButton: {
            padding: 8,
        },
        content: {
            padding: 20,
        },
        saveButton: {
            backgroundColor: theme.primary,
            padding: 16,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 10,
        },
        saveText: {
            color: theme.background,
            fontSize: 18,
            fontWeight: 'bold',
        },
    });
