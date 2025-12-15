import { useState } from 'react';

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
import { Stack, useRouter } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import GoalTutorialModal from '../../components/GoalTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

type TutorialMode = 'general' | 'why' | 'rewrite';

export default function CreateGoal() {
    const router = useRouter();
    const theme = useTheme();
    const styles = getStyles(theme);

    const [title, setTitle] = useState('');
    const [whyText, setWhyText] = useState('');
    const [description, setDescription] = useState(''); // Details
    const [deadline, setDeadline] = useState(new Date().toISOString().split('T')[0]);
    const [category, setCategory] = useState('Career');
    const [confidence, setConfidence] = useState(50);
    const [tags, setTags] = useState('');
    const [imageUri, setImageUri] = useState('');

    const [modalVisible, setModalVisible] = useState(false);
    const [tutorialMode, setTutorialMode] = useState<TutorialMode>('general');

    const showTutorial = (mode: TutorialMode) => {
        setTutorialMode(mode);
        setModalVisible(true);
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [16, 9],
            quality: 0.8,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Missing Title', 'Please enter your goal.');
            return;
        }

        try {
            await Database.addGoal({
                title,
                description,
                why_text: whyText,
                deadline,
                category,
                confidence,
                tags,
                image_uri: imageUri,
            });
            Alert.alert('Goal Set! 🚀', 'Time to manifest.', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        } catch (e) {
            console.error(e);
            Alert.alert('Error', 'Could not save goal.');
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="close" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.title}>New Goal</Text>
                <TouchableOpacity onPress={handleSave} style={styles.saveButtonHeader}>
                    <Text style={styles.saveTextHeader}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Title */}
                <View style={styles.labelRow}>
                    <Text style={styles.label}>Goal Statement</Text>
                    <TouchableOpacity onPress={() => showTutorial('rewrite')}>
                        <Ionicons name="help-circle-outline" size={20} color={theme.primary} />
                    </TouchableOpacity>
                </View>
                <TextInput
                    style={styles.input}
                    placeholder="I earn ₹... (Present Tense)"
                    placeholderTextColor={theme.textSecondary}
                    value={title}
                    onChangeText={setTitle}
                    multiline
                />

                {/* Why */}
                <View style={styles.labelRow}>
                    <Text style={styles.label}>Why do you want this?</Text>
                    <TouchableOpacity onPress={() => showTutorial('why')}>
                        <Ionicons name="help-circle-outline" size={20} color={theme.primary} />
                    </TouchableOpacity>
                </View>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Your emotional motivation..."
                    placeholderTextColor={theme.textSecondary}
                    value={whyText}
                    onChangeText={setWhyText}
                    multiline
                    textAlignVertical="top"
                />

                {/* Details */}
                <Text style={styles.label}>Specific Details</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Describe specific details..."
                    placeholderTextColor={theme.textSecondary}
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    textAlignVertical="top"
                />

                {/* Deadline */}
                <Text style={styles.label}>Deadline (YYYY-MM-DD)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="2026-12-31"
                    placeholderTextColor={theme.textSecondary}
                    value={deadline}
                    onChangeText={setDeadline}
                />

                {/* Category */}
                <Text style={styles.label}>Category</Text>
                <View style={styles.categoryRow}>
                    {['Career', 'Health', 'Relationship', 'Money'].map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.categoryChip, category === cat && styles.activeCategory]}
                            onPress={() => setCategory(cat)}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    category === cat && styles.activeCategoryText,
                                ]}
                            >
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Confidence Slider Placeholder */}
                <Text style={styles.label}>Confidence Level: {confidence}%</Text>
                <View style={styles.sliderContainer}>
                    <View style={styles.sliderTrack}>
                        <View
                            style={[
                                styles.sliderFill,
                                { width: `${confidence}%`, backgroundColor: theme.primary },
                            ]}
                        />
                    </View>
                    <View style={styles.sliderButtons}>
                        <TouchableOpacity
                            onPress={() => setConfidence(Math.max(0, confidence - 10))}
                            style={styles.sliderBtn}
                        >
                            <Ionicons name="remove" size={20} color={theme.text} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setConfidence(Math.min(100, confidence + 10))}
                            style={styles.sliderBtn}
                        >
                            <Ionicons name="add" size={20} color={theme.text} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Tags */}
                <Text style={styles.label}>Tags (comma separated)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="travel, freedom, savings..."
                    placeholderTextColor={theme.textSecondary}
                    value={tags}
                    onChangeText={setTags}
                />

                {/* Image Picker */}
                <Text style={styles.label}>Visual Visualization</Text>
                <TouchableOpacity style={styles.imagePlaceholder} onPress={pickImage}>
                    {imageUri ? (
                        <View style={{ width: '100%', height: '100%' }}>
                            <Image
                                source={{ uri: imageUri }}
                                style={styles.previewImage}
                                resizeMode="cover"
                            />
                            <View style={styles.changeImageOverlay}>
                                <Ionicons name="camera-reverse" size={24} color="#FFF" />
                            </View>
                        </View>
                    ) : (
                        <>
                            <Ionicons name="image-outline" size={30} color={theme.textSecondary} />
                            <Text style={{ color: theme.textSecondary, marginTop: 5 }}>
                                Add Image
                            </Text>
                        </>
                    )}
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>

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
            paddingHorizontal: 20,
            paddingVertical: 15,
        },
        backButton: { padding: 8 },
        title: {
            color: theme.text,
            fontSize: 18,
            fontWeight: 'bold',
        },
        saveButtonHeader: {
            paddingHorizontal: 12,
            paddingVertical: 6,
            backgroundColor: theme.primary,
            borderRadius: 20,
        },
        saveTextHeader: {
            color: theme.background,
            fontWeight: 'bold',
        },
        content: {
            padding: 20,
        },
        labelRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 16,
            marginBottom: 8,
        },
        label: {
            color: theme.textSecondary,
            fontWeight: 'bold',
            marginBottom: 8,
            marginTop: 16,
        },
        input: {
            backgroundColor: theme.surface,
            borderRadius: 12,
            padding: 16,
            color: theme.text,
            fontSize: 16,
            borderWidth: 1,
            borderColor: theme.textSecondary + '0D',
        },
        textArea: {
            minHeight: 100,
        },
        categoryRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
        },
        categoryChip: {
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: theme.textSecondary,
        },
        activeCategory: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        categoryText: {
            color: theme.textSecondary,
        },
        activeCategoryText: {
            color: theme.background,
            fontWeight: 'bold',
        },
        sliderContainer: {
            marginTop: 10,
        },
        sliderTrack: {
            height: 10,
            backgroundColor: theme.surface,
            borderRadius: 5,
            overflow: 'hidden',
            marginBottom: 10,
        },
        sliderFill: {
            height: '100%',
        },
        sliderButtons: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        sliderBtn: {
            backgroundColor: theme.surface,
            padding: 10,
            borderRadius: 20,
        },
        imagePlaceholder: {
            height: 150,
            backgroundColor: theme.surface,
            borderRadius: 12,
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderStyle: 'dashed',
            overflow: 'hidden',
        },
        previewImage: {
            width: '100%',
            height: '100%',
            borderRadius: 12,
        },
        changeImageOverlay: {
            position: 'absolute',
            bottom: 10,
            right: 10,
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: 8,
            borderRadius: 20,
        },
    });
