import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

type MagicCheckCardProps = {
    payee: string;
    amount: string;
    memo?: string;
    date: string;
};

export default function MagicCheckCard({ payee, amount, memo, date }: MagicCheckCardProps) {
    const theme = useTheme();
    const styles = getStyles(theme);

    return (
        <View style={styles.container}>
            {/* Background Pattern (Simple dots or lines simulation via borders/colors) */}

            <View style={styles.header}>
                <View>
                    <Text style={styles.bankName}>The Bank of the Universe</Text>
                    <Text style={styles.bankAddress}>Infinite Avenues, 777</Text>
                    <Text style={styles.bankAddress}>The Vortex, 5th Dimension</Text>
                </View>
                <View style={styles.checkNumber}>
                    <Text style={styles.checkNumberText}>1111</Text>
                </View>
            </View>

            <View style={styles.dateRow}>
                <Text style={styles.dateLabel}>Date:</Text>
                <Text style={styles.dateValue}>{new Date(date).toLocaleDateString()}</Text>
            </View>

            <View style={styles.payRow}>
                <Text style={styles.payLabel}>Pay to the Order of:</Text>
                <View style={styles.payeeContainer}>
                    <Text style={styles.payeeText}>{payee}</Text>
                </View>
                <View style={styles.amountBox}>
                    <Text style={styles.currency}>$</Text>
                    <Text style={styles.amountText}>{amount}</Text>
                </View>
            </View>

            <View style={styles.memoRow}>
                <Text style={styles.memoLabel}>For:</Text>
                <View style={styles.memoContainer}>
                    <Text style={styles.memoText}>{memo}</Text>
                </View>
                <View style={styles.signatureContainer}>
                    <Text style={styles.signatureLabel}>Signed:</Text>
                    <Text style={styles.signatureText}>The Universe</Text>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.routing}>000000000 : 111111111 : 000</Text>
            </View>
        </View>
    );
}

const getStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            backgroundColor: theme.mode === 'dark' ? '#1E293B' : '#F0F9FF', // Light blue tint or slate
            borderRadius: 12,
            padding: 20,
            marginBottom: 20,
            borderWidth: 2,
            borderColor: theme.primary,
            shadowColor: theme.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 8,
            elevation: 5,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 20,
        },
        bankName: {
            fontFamily: 'serif', // Use serif if available, or system
            fontSize: 18,
            fontWeight: 'bold',
            color: theme.primary,
            marginBottom: 4,
        },
        bankAddress: {
            fontSize: 10,
            color: theme.textSecondary,
        },
        checkNumber: {
            justifyContent: 'flex-start',
        },
        checkNumberText: {
            fontSize: 16,
            fontWeight: 'bold',
            color: theme.textSecondary,
        },
        dateRow: {
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            marginBottom: 10,
        },
        dateLabel: {
            marginRight: 8,
            color: theme.text,
            fontWeight: 'bold',
        },
        dateValue: {
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary,
            minWidth: 100,
            textAlign: 'center',
            color: theme.text,
            fontSize: 16,
        },
        payRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
            flexWrap: 'wrap',
        },
        payLabel: {
            fontSize: 14,
            fontWeight: 'bold',
            color: theme.text,
            marginRight: 8,
            marginBottom: 4,
        },
        payeeContainer: {
            flex: 1,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary,
            marginRight: 10,
            minWidth: 150,
        },
        payeeText: {
            fontSize: 18,
            fontStyle: 'italic',
            color: theme.text,
            paddingBottom: 4,
        },
        amountBox: {
            borderWidth: 1,
            borderColor: theme.textSecondary,
            paddingHorizontal: 8,
            paddingVertical: 4,
            flexDirection: 'row',
            alignItems: 'center',
            minWidth: 80,
        },
        currency: {
            fontSize: 16,
            fontWeight: 'bold',
            color: theme.text,
            marginRight: 4,
        },
        amountText: {
            fontSize: 18,
            fontWeight: 'bold',
            color: theme.text,
        },
        memoRow: {
            flexDirection: 'row',
            alignItems: 'flex-end',
            marginBottom: 20,
        },
        memoLabel: {
            fontSize: 14,
            fontWeight: 'bold',
            color: theme.text,
            marginRight: 8,
        },
        memoContainer: {
            flex: 1,
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary,
            marginRight: 20,
        },
        memoText: {
            fontSize: 14,
            color: theme.text,
            paddingBottom: 4,
        },
        signatureContainer: {
            borderBottomWidth: 1,
            borderBottomColor: theme.textSecondary,
            minWidth: 120,
            alignItems: 'center',
        },
        signatureLabel: {
            fontSize: 10,
            color: theme.textSecondary,
            position: 'absolute',
            bottom: -16,
        },
        signatureText: {
            fontFamily: 'serif',
            fontStyle: 'italic',
            fontSize: 18,
            color: theme.primary,
            paddingBottom: 4,
        },
        footer: {
            marginTop: 10,
            alignItems: 'center',
        },
        routing: {
            fontFamily: 'monospace',
            fontSize: 14,
            letterSpacing: 2,
            color: theme.textSecondary,
        },
    });
