import { useState } from 'react';

import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import FTBAInputCard from '../../components/FTBAInputCard';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

export default function FTBANewScreen() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    // Form State
    const [moodIntensity, setMoodIntensity] = useState(5);
    const [selectedEmotion, setSelectedEmotion] = useState('');
    const [feelText, setFeelText] = useState('');

    const [thinkText, setThinkText] = useState('');
    const [isHelpful, setIsHelpful] = useState<boolean | null>(null);

    const [believeText, setBelieveText] = useState('');
    const [actText, setActText] = useState('');

    const handleSave = async () => {
        if (!feelText || !thinkText || !believeText || !actText) {
            Alert.alert('Complete Steps', 'Please fill in all the steps to shift your vibration.');
            return;
        }

        try {
            await Database.addEntry({
                feel_emotion: selectedEmotion || 'Neutral',
                feel_text: feelText,
                think: thinkText,
                believe: believeText,
                act: actText,
                mood_intensity: moodIntensity,
                is_helpful: isHelpful ? 1 : 0,
                vibration_score: calculateVibrationScore(),
            });

            // If low mood, maybe show a gentle alert?
            // But silent helper handles it on dashboard.

            router.replace('/(tabs)/dashboard');
        } catch (e) {
            Alert.alert('Error', 'Could not save entry.');
        }
    };

    const calculateVibrationScore = () => {
        // Simple algo: Intensity (1-10) + Helpful Thought Bonus (5)
        let score = moodIntensity;
        if (isHelpful) score += 5;
        // Max 10? Or just raw score. Let's keep it simple for now.
        return Math.min(10, score);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>New Shift</Text>
                <TouchableOpacity
                    onPress={() => router.push('/ftba/history' as any)}
                    style={styles.historyButton}
                >
                    <Ionicons name="time-outline" size={24} color={theme.textSecondary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.subtitle}>Feel. Think. Believe. Act.</Text>

                {/* Step 1: Feel */}
                <FTBAInputCard
                    type="feel"
                    index={0}
                    value={feelText}
                    onChange={setFeelText}
                    emotion={selectedEmotion}
                    onEmotionChange={setSelectedEmotion}
                    intensity={moodIntensity}
                    onIntensityChange={setMoodIntensity}
                    placeholder="I feel..."
                />

                {/* Step 2: Think */}
                <FTBAInputCard
                    type="think"
                    index={1}
                    value={thinkText}
                    onChange={setThinkText}
                    selectedEmotion={selectedEmotion}
                    isHelpful={isHelpful}
                    onHelpfulChange={setIsHelpful}
                    placeholder="I think..."
                />

                {/* Step 3: Believe */}
                <FTBAInputCard
                    type="believe"
                    index={2}
                    value={believeText}
                    onChange={setBelieveText}
                    placeholder="I believe..."
                />

                {/* Step 4: Act */}
                <FTBAInputCard
                    type="act"
                    index={3}
                    value={actText}
                    onChange={setActText}
                    placeholder="I act..."
                />

                <TouchableOpacity style={styles.submitButton} onPress={handleSave}>
                    <Text style={styles.submitText}>Complete Shift</Text>
                    <Ionicons name="checkmark-circle" size={24} color={theme.background} />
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
        backButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        historyButton: { padding: 8 },
        content: {
            padding: 20,
        },
        subtitle: {
            color: theme.textSecondary,
            textAlign: 'center',
            marginBottom: 20,
            fontWeight: '500',
        },
        submitButton: {
            backgroundColor: theme.primary,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
            borderRadius: 16,
            marginTop: 10,
            gap: 10,
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
        },
        submitText: {
            color: theme.background,
            fontSize: 18,
            fontWeight: 'bold',
        },
    });
