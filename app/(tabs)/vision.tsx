import { useEffect, useState } from 'react';

import {
    Alert,
    Dimensions,
    FlatList,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { Stack } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import VisionTutorialModal from '../../components/VisionTutorialModal';
import { useTheme } from '../../hooks/useTheme';
import { Database } from '../../services/Database';

const { width, height } = Dimensions.get('window');

interface VisionItem {
    id: number;
    image_uri: string;
    caption: string;
    emotion?: string;
}

// Initial seed data if empty
const SEED_DATA = [
    {
        id: 1,
        image_uri:
            'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        caption: 'Creative and bright workspace.',
    },
    {
        id: 2,
        image_uri:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        caption: 'Peaceful beach vacation.',
    },
];

export default function VisionBoard() {
    const theme = useTheme();
    const styles = getStyles(theme);
    const [items, setItems] = useState<VisionItem[]>([]);
    const [loading, setLoading] = useState(true);

    // Modes
    const [slideshowVisible, setSlideshowVisible] = useState(false);
    const [addModalVisible, setAddModalVisible] = useState(false);
    const [tutorialVisible, setTutorialVisible] = useState(false);

    // Form
    const [newImage, setNewImage] = useState('');
    const [newCaption, setNewCaption] = useState('');
    const [selectedEmotion, setSelectedEmotion] = useState('');
    const [selectedItem, setSelectedItem] = useState<VisionItem | null>(null);

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        setLoading(true);
        const data = await Database.getVisionItems();
        if (data && data.length > 0) {
            setItems(data as VisionItem[]);
        }
        setLoading(false);
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1], // Square is good for grid
            quality: 0.8,
        });

        if (!result.canceled) {
            setNewImage(result.assets[0].uri);
        }
    };

    const handleAdd = async () => {
        if (!newImage.trim()) {
            Alert.alert('Image Required', 'Please pick an image or paste a link.');
            return;
        }

        try {
            await Database.addVisionItem({
                image_uri: newImage.trim(),
                caption: newCaption.trim(),
                emotion: selectedEmotion,
            });
            setNewImage('');
            setNewCaption('');
            setSelectedEmotion('');
            setAddModalVisible(false);
            loadItems();
        } catch (e) {
            Alert.alert('Error', 'Could not save.');
        }
    };

    const handleDelete = async (id: number) => {
        Alert.alert('Delete?', 'Remove this vision?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    await Database.deleteVisionItem(id);
                    loadItems();
                },
            },
        ]);
    };

    const renderItem = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.gridItem}
            onLongPress={() => handleDelete(item.id)}
            onPress={() => setSelectedItem(item)}
        >
            <Image source={{ uri: item.image_uri }} style={styles.gridImage} resizeMode="cover" />

            {item.emotion ? (
                <View style={styles.emotionTag}>
                    <Text style={styles.emotionText}>{item.emotion}</Text>
                </View>
            ) : null}

            {item.caption ? (
                <View style={styles.captionOverlay}>
                    <Text style={styles.captionText} numberOfLines={2}>
                        {item.caption}
                    </Text>
                </View>
            ) : null}
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <View style={{ width: 32 }} />
                <Text style={styles.title}>Vision Board</Text>
                <View style={styles.headerRight}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => setSlideshowVisible(true)}
                        disabled={items.length === 0}
                    >
                        <Ionicons
                            name="play-circle-outline"
                            size={28}
                            color={items.length > 0 ? theme.primary : theme.textSecondary}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => setTutorialVisible(true)}
                    >
                        <Ionicons name="information-circle-outline" size={24} color={theme.text} />
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={styles.gridContent}
                columnWrapperStyle={styles.columnWrapper}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="images-outline" size={64} color={theme.textSecondary} />
                        <Text style={styles.emptyText}>Visualize your future.</Text>
                        <Text style={styles.emptySubtext}>
                            Add images that make you FEEL the goal.
                        </Text>
                    </View>
                }
            />

            <TouchableOpacity style={styles.fab} onPress={() => setAddModalVisible(true)}>
                <Ionicons name="add" size={32} color={theme.background} />
            </TouchableOpacity>

            {/* Add Image Modal */}
            <Modal visible={addModalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.addContent}>
                        <Text style={styles.modalTitle}>Add to Vision</Text>

                        {/* Reality Check Tip */}
                        <View style={styles.tipContainer}>
                            <Ionicons name="sparkles" size={16} color={theme.primary} />
                            <Text style={styles.tipText}>
                                Does this image excite you or pressure you?
                            </Text>
                        </View>

                        {/* Image Picker Section */}
                        <Text style={styles.label}>Visual</Text>
                        {newImage ? (
                            <View style={styles.previewContainer}>
                                <Image source={{ uri: newImage }} style={styles.imagePreview} />
                                <TouchableOpacity style={styles.changeImageBtn} onPress={pickImage}>
                                    <Ionicons name="camera-reverse" size={20} color="#FFF" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.clearImageBtn}
                                    onPress={() => setNewImage('')}
                                >
                                    <Ionicons name="close" size={16} color="#FFF" />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View>
                                <TouchableOpacity style={styles.pickButton} onPress={pickImage}>
                                    <Ionicons name="image" size={24} color={theme.primary} />
                                    <Text style={styles.pickButtonText}>Pick from Gallery</Text>
                                </TouchableOpacity>

                                <View style={styles.orContainer}>
                                    <View
                                        style={[
                                            styles.line,
                                            { backgroundColor: theme.textSecondary + '33' },
                                        ]}
                                    />
                                    <Text style={styles.orText}>OR</Text>
                                    <View
                                        style={[
                                            styles.line,
                                            { backgroundColor: theme.textSecondary + '33' },
                                        ]}
                                    />
                                </View>

                                <TextInput
                                    style={styles.inputLink}
                                    placeholder="Paste Image Link"
                                    placeholderTextColor={theme.textSecondary}
                                    value={newImage}
                                    onChangeText={setNewImage}
                                />
                            </View>
                        )}

                        <View style={{ height: 16 }} />

                        <Text style={styles.label}>Caption (Affirmation)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="I feel..."
                            placeholderTextColor={theme.textSecondary}
                            value={newCaption}
                            onChangeText={setNewCaption}
                        />

                        {/* Emotion Selector */}
                        <Text style={styles.label}>How does this make you feel?</Text>
                        <View style={styles.emotionContainer}>
                            {['Calm', 'Excited', 'Secure', 'Free'].map((emo) => (
                                <TouchableOpacity
                                    key={emo}
                                    style={[
                                        styles.emotionChip,
                                        selectedEmotion === emo && {
                                            backgroundColor: theme.primary,
                                            borderColor: theme.primary,
                                        },
                                    ]}
                                    onPress={() => setSelectedEmotion(emo)}
                                >
                                    <Text
                                        style={[
                                            styles.emotionChipText,
                                            selectedEmotion === emo && { color: theme.background },
                                        ]}
                                    >
                                        {emo}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={() => setAddModalVisible(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                                <Text style={styles.addText}>Add</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Slideshow Modal */}
            <Modal visible={slideshowVisible} animationType="fade">
                <View style={styles.slideshowContainer}>
                    <TouchableOpacity
                        style={styles.closeSlideshow}
                        onPress={() => setSlideshowVisible(false)}
                    >
                        <Ionicons name="close" size={30} color="#FFF" />
                    </TouchableOpacity>

                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        style={{ flex: 1 }}
                    >
                        {items.map((item) => (
                            <View key={item.id} style={styles.slide}>
                                <Image
                                    source={{ uri: item.image_uri }}
                                    style={styles.slideImage}
                                    resizeMode="contain"
                                />
                                <View style={styles.slideCaptionContainer}>
                                    <Text style={styles.slideCaption}>{item.caption}</Text>
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>
            </Modal>

            {/* Detail Interactive Modal */}
            <Modal visible={!!selectedItem} transparent animationType="fade">
                <View style={styles.detailOverlay}>
                    <TouchableOpacity
                        style={styles.closeDetail}
                        onPress={() => setSelectedItem(null)}
                    >
                        <Ionicons name="close-circle" size={40} color="#FFF" />
                    </TouchableOpacity>

                    {selectedItem && (
                        <View style={styles.detailContent}>
                            <Image
                                source={{ uri: selectedItem.image_uri }}
                                style={styles.detailImage}
                                resizeMode="contain"
                            />

                            <View style={styles.detailTextContainer}>
                                {selectedItem.emotion ? (
                                    <View
                                        style={[
                                            styles.detailBadge,
                                            { backgroundColor: theme.primary },
                                        ]}
                                    >
                                        <Ionicons name="heart" size={16} color={theme.background} />
                                        <Text style={styles.detailBadgeText}>
                                            {selectedItem.emotion}
                                        </Text>
                                    </View>
                                ) : null}
                                <Text style={styles.detailCaption}>"{selectedItem.caption}"</Text>
                                <Text style={styles.detailSubtext}>
                                    Visualize this as already yours.
                                </Text>
                            </View>
                        </View>
                    )}
                </View>
            </Modal>

            <VisionTutorialModal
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
            borderBottomColor: theme.textSecondary + '0D',
        },
        title: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
        },
        headerRight: {
            flexDirection: 'row',
            gap: 15,
        },
        iconButton: { padding: 4 },
        gridContent: {
            padding: 15,
        },
        columnWrapper: {
            justifyContent: 'space-between',
            marginBottom: 15,
        },
        gridItem: {
            width: (width - 45) / 2,
            height: (width - 45) / 2,
            borderRadius: 12,
            backgroundColor: theme.surface,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: theme.textSecondary + '1A',
        },
        gridImage: {
            width: '100%',
            height: '100%',
        },
        captionOverlay: {
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: 8,
        },
        captionText: {
            color: '#FFF',
            fontSize: 12,
            fontWeight: 'bold',
            textAlign: 'center',
        },
        emotionTag: {
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: 'rgba(0,0,0,0.6)',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
        },
        emotionText: {
            color: '#FFF',
            fontSize: 10,
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        emptyContainer: {
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 50,
        },
        emptyText: {
            color: theme.textSecondary,
            marginTop: 16,
            fontSize: 18,
            fontWeight: 'bold',
        },
        emptySubtext: {
            color: theme.textSecondary,
            marginTop: 8,
            fontSize: 14,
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
        // Add Modal & Picker
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            padding: 20,
        },
        addContent: {
            backgroundColor: theme.surface,
            borderRadius: 20,
            padding: 20,
            maxHeight: '90%',
        },
        modalTitle: {
            color: theme.text,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 20,
            textAlign: 'center',
        },
        tipContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.primary + '1A',
            padding: 10,
            borderRadius: 10,
            marginBottom: 20,
            gap: 8,
        },
        tipText: {
            color: theme.primary,
            fontSize: 13,
            fontWeight: '500',
            flex: 1,
        },
        label: {
            color: theme.textSecondary,
            marginBottom: 8,
            fontWeight: 'bold',
        },
        // Preview
        previewContainer: {
            height: 150,
            width: '100%',
            borderRadius: 12,
            overflow: 'hidden',
            marginBottom: 20,
            backgroundColor: theme.background,
            justifyContent: 'center',
            alignItems: 'center',
        },
        imagePreview: {
            width: '100%',
            height: '100%',
            borderRadius: 12,
            resizeMode: 'cover',
        },
        changeImageBtn: {
            position: 'absolute',
            bottom: 10,
            right: 10,
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: 8,
            borderRadius: 20,
        },
        clearImageBtn: {
            position: 'absolute',
            top: 10,
            right: 10,
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: 6,
            borderRadius: 15,
        },
        // Pick Button
        pickButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.primary + '1A',
            padding: 15,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.primary + '4D',
            gap: 10,
            marginBottom: 10,
        },
        pickButtonText: {
            color: theme.primary,
            fontWeight: 'bold',
            fontSize: 16,
        },
        orContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 10,
            gap: 10,
        },
        line: {
            flex: 1,
            height: 1,
        },
        orText: {
            color: theme.textSecondary,
            fontSize: 12,
        },
        inputLink: {
            backgroundColor: theme.background,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 10,
            padding: 12,
            color: theme.text,
            fontSize: 12,
            marginBottom: 5,
        },
        input: {
            backgroundColor: theme.background,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            borderRadius: 10,
            padding: 12,
            color: theme.text,
            marginBottom: 20,
        },
        emotionContainer: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 20,
        },
        emotionChip: {
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: theme.textSecondary + '33',
            backgroundColor: theme.background,
        },
        emotionChipText: {
            color: theme.text,
            fontSize: 13,
            fontWeight: '600',
        },
        modalButtons: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 10,
        },
        cancelButton: {
            padding: 15,
            borderRadius: 10,
            flex: 1,
            alignItems: 'center',
            marginRight: 10,
            backgroundColor: theme.background,
        },
        cancelText: {
            color: theme.text,
            fontWeight: 'bold',
        },
        addButton: {
            padding: 15,
            borderRadius: 10,
            flex: 1,
            alignItems: 'center',
            marginLeft: 10,
            backgroundColor: theme.primary,
        },
        addText: {
            color: theme.background,
            fontWeight: 'bold',
        },
        // Slideshow
        slideshowContainer: {
            flex: 1,
            backgroundColor: '#000',
        },
        closeSlideshow: {
            position: 'absolute',
            top: 40,
            right: 20,
            zIndex: 10,
            padding: 10,
        },
        slide: {
            width: width,
            height: height,
            justifyContent: 'center',
            alignItems: 'center',
        },
        slideImage: {
            width: width,
            height: height * 0.8,
        },
        slideCaptionContainer: {
            position: 'absolute',
            bottom: 80,
            paddingHorizontal: 20,
            alignItems: 'center',
        },
        slideCaption: {
            color: '#FFF',
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
            textShadowColor: 'rgba(0,0,0,0.8)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 10,
        },
        // Detail Modal
        detailOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.9)',
            justifyContent: 'center',
            alignItems: 'center',
        },
        detailContent: {
            width: width,
            alignItems: 'center',
        },
        detailImage: {
            width: width,
            height: width, // Square or fit? Let's try contain with specific height
            maxHeight: height * 0.6,
            marginBottom: 20,
        },
        detailTextContainer: {
            paddingHorizontal: 20,
            alignItems: 'center',
        },
        detailBadge: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 20,
            marginBottom: 16,
        },
        detailBadgeText: {
            color: '#FFF', // Always white on badge
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        detailCaption: {
            color: '#FFF',
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 10,
        },
        detailSubtext: {
            color: 'rgba(255,255,255,0.7)',
            fontSize: 14,
            fontStyle: 'italic',
        },
        closeDetail: {
            position: 'absolute',
            top: 40,
            right: 20,
            zIndex: 20,
        },
    });
