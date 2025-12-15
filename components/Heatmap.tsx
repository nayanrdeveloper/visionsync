import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

type HeatmapProps = {
    data: any[];
};

export default function Heatmap({ data }: HeatmapProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    // Generate last 35 days (5 weeks) for a nice grid
    const days = Array.from({ length: 35 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (34 - i));
        return d;
    });

    const toLocalISOString = (date: Date) => {
        const offset = date.getTimezoneOffset() * 60000;
        const localISOTime = new Date(date.getTime() - offset).toISOString().slice(0, 10);
        return localISOTime;
    };

    const getIntensity = (day: Date) => {
        const dateStr = toLocalISOString(day);

        // Find entries that match this local date
        const hasEntry = data.some((item: any) => {
            const itemDate = new Date(item.date);
            return toLocalISOString(itemDate) === dateStr;
        });

        return hasEntry ? 1 : 0;
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Consistency Heatmap</Text>
                <Text style={styles.subtitle}>{data.length} entries</Text>
            </View>

            <View style={styles.grid}>
                {days.map((day, i) => {
                    const intensity = getIntensity(day);
                    const isToday = toLocalISOString(new Date()) === toLocalISOString(day);

                    return (
                        <View
                            key={i}
                            style={[
                                styles.cell,
                                intensity > 0 && { backgroundColor: theme.primary },
                                isToday && { borderColor: theme.text, borderWidth: 1 },
                            ]}
                        />
                    );
                })}
            </View>
            <View style={styles.legendContainer}>
                <Text style={styles.legend}>Less</Text>
                <View style={[styles.cell, { backgroundColor: theme.textSecondary + '1A' }]} />
                <View style={[styles.cell, { backgroundColor: theme.primary }]} />
                <Text style={styles.legend}>More</Text>
            </View>
        </View>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            marginBottom: 20,
            backgroundColor: theme.surface,
            padding: 16,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: theme.textSecondary + '0D',
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 12,
            alignItems: 'center',
        },
        title: {
            color: theme.text,
            fontWeight: 'bold',
            fontSize: 16,
        },
        subtitle: {
            color: theme.primary,
            fontWeight: 'bold',
        },
        grid: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 6,
            justifyContent: 'center',
        },
        cell: {
            width: 20,
            height: 20,
            borderRadius: 4,
            backgroundColor: theme.textSecondary + '1A', // transparent gray
        },
        legendContainer: {
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginTop: 12,
            gap: 8,
        },
        legend: {
            color: theme.textSecondary,
            fontSize: 10,
        },
    });
