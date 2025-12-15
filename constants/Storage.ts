import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageKeys = {
    USER_NAME: 'user_name',
    IS_ONBOARDED: 'is_onboarded',
    VIBRATION_SCORE_PREFIX: 'vibration_', // + date
    RITUALS_PREFIX: 'rituals_', // + date
    THEME_MODE: 'theme_mode',
};

export const Storage = {
    async getItem(key: string) {
        try {
            return await AsyncStorage.getItem(key);
        } catch (e) {
            console.error('Failed to get item', e);
            return null;
        }
    },
    async setItem(key: string, value: string) {
        try {
            await AsyncStorage.setItem(key, value);
        } catch (e) {
            console.error('Failed to set item', e);
        }
    },
    async removeItem(key: string) {
        try {
            await AsyncStorage.removeItem(key);
        } catch (e) {
            console.error('Failed to remove item', e);
        }
    },
};
