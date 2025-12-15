import { useState } from 'react';

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '../hooks/useTheme';

type RitualProps = {
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
};

export default function RitualCheckbox({ title, icon }: RitualProps) {
    const theme = useTheme();
    const styles = getStyles(theme);
    const [checked, setChecked] = useState(false);

    const handlePress = () => {
        setChecked(!checked);
    };

    return (
        <TouchableOpacity
            style={[styles.container, checked && styles.checkedContainer]}
            onPress={handlePress}
            activeOpacity={0.7}
        >
            <View style={styles.iconBox}>
                <Ionicons
                    name={icon}
                    size={20}
                    color={checked ? theme.background : theme.primary}
                />
            </View>
            <Text style={[styles.text, checked && styles.checkedText]}>{title}</Text>

            <View style={[styles.checkbox, checked && styles.checkedBox]}>
                {checked && <Ionicons name="checkmark" size={16} color={theme.background} />}
            </View>
        </TouchableOpacity>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.surface,
            padding: 16,
            borderRadius: 12,
            marginBottom: 10,
            borderWidth: 1,
            borderColor: theme.textSecondary + '0D', // subtle
        },
        checkedContainer: {
            backgroundColor: theme.primary + '0D',
            borderColor: theme.primary + '33',
        },
        iconBox: {
            marginRight: 15,
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: theme.primary + '1A',
            justifyContent: 'center',
            alignItems: 'center',
        },
        text: {
            flex: 1,
            color: theme.text,
            fontSize: 16,
            fontWeight: '500',
        },
        checkedText: {
            color: theme.textSecondary,
            textDecorationLine: 'line-through',
        },
        checkbox: {
            width: 24,
            height: 24,
            borderRadius: 6,
            borderWidth: 2,
            borderColor: theme.textSecondary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        checkedBox: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
    });
