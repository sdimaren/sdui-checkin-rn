import { Pressable, StyleSheet, Text, ViewStyle, TextStyle } from 'react-native';
import { KnownComponent } from '../../types/components';
import { useSDUI } from '../../core/SDUIContext';

type SubmitActionProps = Extract<KnownComponent, { type: 'submit_action' }>['props'];

export const SubmitAction = ({
    title,
    intent = 'primary',
    style,
    action = 'submit',
    accessibilityLabel,
    accessibilityHint,
}: SubmitActionProps) => {
    const { onAction } = useSDUI();

    const handlePress = () => {
        if (onAction) {
            onAction(action);
            return;
        }
    };

    const isPrimary = intent === 'primary';

    const containerStyleOverride = style as ViewStyle;
    const textStyleOverride: TextStyle = {
        color: style?.color,
        fontSize: style?.fontSize,
        fontWeight: style?.fontWeight as TextStyle['fontWeight'],
        textAlign: style?.textAlign as TextStyle['textAlign'],
    };

    Object.keys(textStyleOverride).forEach(key =>
        (textStyleOverride as any)[key] === undefined && delete (textStyleOverride as any)[key]
    );

    return (
        <Pressable
            style={({ pressed }) => [
                styles.base,
                isPrimary ? styles.primary : styles.secondary,
                containerStyleOverride,
                pressed && styles.pressed
            ]}
            onPress={handlePress}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel ?? title}
            accessibilityHint={accessibilityHint}
        >
            <Text style={[
                styles.textBase,
                isPrimary ? styles.textPrimary : styles.textSecondary,
                textStyleOverride
            ]}>
                {title}
            </Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    base: {
        paddingVertical: 14,
        borderRadius: 999,
        alignItems: 'center',
    },
    primary: { backgroundColor: '#0ea5e9' },
    secondary: { backgroundColor: '#64748b' },
    textBase: {
        fontWeight: '600',
        fontSize: 16,
    },
    textPrimary: { color: '#fff' },
    textSecondary: { color: '#f8fafc' },
    pressed: { opacity: 0.8 },
});
