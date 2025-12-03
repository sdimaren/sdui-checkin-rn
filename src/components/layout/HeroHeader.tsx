import { StyleSheet, Text, View } from 'react-native';
import { ViewStyle } from 'react-native';

import { KnownComponent, SDUIStyle } from '../../types/components';

type HeroHeaderProps = Extract<KnownComponent, { type: 'hero_header' }>['props'] & {
    style?: SDUIStyle;
};

export const HeroHeader = ({ title, subtitle, style }: HeroHeaderProps) => {
    const overrideStyle = style as ViewStyle;

    return (
        <View style={[styles.container, overrideStyle]} accessibilityRole="header">
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
        gap: 8,
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        color: '#1E293B',
    },
    subtitle: {
        fontSize: 16,
        color: '#1E293B',
        opacity: 0.7,
    },
});
