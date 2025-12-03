import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { useCheckInStore } from '../../features/check-in/useCheckInStore';

export const ProgressBar = () => {
    const currentStepIndex = useCheckInStore((state) => state.currentStepIndex);

    const current = currentStepIndex + 1;
    const total = 3;

    const safeTotal = Math.max(total, 1);
    const safeCurrent = Math.min(current, safeTotal);

    const progress = (safeCurrent / safeTotal) * 100;

    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: withTiming(`${progress}%`, {
                duration: 300,
                easing: Easing.inOut(Easing.ease),
            }),
        };
    });

    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                <View style={styles.track}>
                    <Animated.View style={[styles.fill, animatedStyle]} />
                </View>
                <Text style={styles.text}>
                    Step {safeCurrent} of {safeTotal}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        marginBottom: 16,
    },
    container: {
        marginBottom: 24,
        alignItems: 'center',
    },
    track: {
        width: '100%',
        height: 6,
        backgroundColor: '#F0F9FF',
        borderRadius: 3,
        marginBottom: 8,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
        backgroundColor: '#FBBF24',
        borderRadius: 3,
    },
    text: {
        fontSize: 14,
        color: '#1E293B',
        fontWeight: '500',
    },
});
