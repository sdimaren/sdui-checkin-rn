import { useEffect, useState, useCallback, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    cancelAnimation,
    interpolateColor,
    useDerivedValue,
    withRepeat,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { KnownComponent } from '../../types/components';

type BreathingBubbleProps = Extract<KnownComponent, { type: 'breathing_exercise' }>['props'];

const PATTERNS = {
    'box': {
        inhale: 4000,
        holdIn: 4000,
        exhale: 4000,
        holdOut: 4000,
        label: 'Box Breathing',
        description: 'Inhale for 4, hold for 4, exhale for 4, hold for 4. This technique helps to heighten focus, reduce stress, and clear your mind.'
    },
    '4-7-8': {
        inhale: 4000,
        holdIn: 7000,
        exhale: 8000,
        holdOut: 0,
        label: 'Relaxing Breath',
        description: 'Inhale for 4, hold for 7, exhale for 8. This pattern acts as a natural tranquilizer for the nervous system, helping you relax and sleep better.'
    },
    'coherence': {
        inhale: 5000,
        holdIn: 0,
        exhale: 5000,
        holdOut: 0,
        label: 'Coherence',
        description: 'Continuous rhythmic breathing (5s in, 5s out) to synchronize your heart and brain rhythms, promoting emotional balance and calm.'
    },
};

export const BreathingBubble = ({
    instruction,
    pattern = 'coherence'
}: BreathingBubbleProps) => {
    const scale = useSharedValue(1);
    const rotation = useSharedValue(0);
    const [currentPhase, setCurrentPhase] = useState('Ready');
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const animatedColor = useDerivedValue(() => {
        return interpolateColor(
            scale.value,
            [1, 1.5],
            ['#60A5FA', '#22D3EE']
        );
    });

    const updatePhase = useCallback((newPhase: string) => {
        setCurrentPhase(newPhase);
    }, []);

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, { duration: 10000, easing: Easing.linear }),
            -1,
            false
        );

        const config = PATTERNS[pattern] || PATTERNS['coherence'];

        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        cancelAnimation(scale);
        scale.value = 1;

        let isCancelled = false;

        const startHoldIn = () => {
            if (isCancelled) return;
            if (config.holdIn > 0) {
                updatePhase('Hold');
                timeoutRef.current = setTimeout(() => {
                    startExhale();
                }, config.holdIn);
            } else {
                startExhale();
            }
        };

        const startExhale = () => {
            if (isCancelled) return;
            updatePhase('Exhale');
            scale.value = withTiming(1.0, {
                duration: config.exhale,
                easing: Easing.inOut(Easing.quad)
            }, (finished) => {
                if (finished && !isCancelled) scheduleOnRN(startHoldOut);
            });
        };

        const startHoldOut = () => {
            if (isCancelled) return;
            if (config.holdOut > 0) {
                updatePhase('Hold');
                timeoutRef.current = setTimeout(() => {
                    startInhale();
                }, config.holdOut);
            } else {
                startInhale();
            }
        };

        const startInhale = () => {
            if (isCancelled) return;
            updatePhase('Inhale');
            scale.value = withTiming(1.5, {
                duration: config.inhale,
                easing: Easing.inOut(Easing.quad)
            }, (finished) => {
                if (finished && !isCancelled) scheduleOnRN(startHoldIn);
            });
        };

        startInhale();

        return () => {
            isCancelled = true;
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            cancelAnimation(scale);
            cancelAnimation(rotation);
        };
    }, [pattern, scale, rotation, updatePhase]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        backgroundColor: animatedColor.value,
        shadowColor: animatedColor.value,
    }));

    // Layer 1
    const blob1Style = useAnimatedStyle(() => ({
        transform: [
            { scale: scale.value },
            { rotate: `${rotation.value}deg` }
        ],
        backgroundColor: animatedColor.value,
        opacity: 0.6,
    }));

    // Layer 2
    const blob2Style = useAnimatedStyle(() => ({
        transform: [
            { scale: scale.value },
            { rotate: `-${rotation.value * 0.8}deg` }
        ],
        backgroundColor: animatedColor.value,
        opacity: 0.4,
    }));

    return (
        <View style={styles.container}>
            <View style={styles.bubbleContainer}>
                <View style={styles.guideCircle} />

                <Animated.View style={[styles.blob, styles.blob1, blob1Style]} />
                <Animated.View style={[styles.blob, styles.blob2, blob2Style]} />

                <Animated.View style={[styles.bubble, animatedStyle]} />

                <View style={styles.textOverlay}>
                    <Text style={styles.phaseText}>{currentPhase}</Text>
                </View>
            </View>

            <Text style={styles.patternLabel}>
                {PATTERNS[pattern]?.label || 'Breathing Exercise'}
            </Text>

            <Text style={styles.instruction}>
                {instruction || PATTERNS[pattern]?.description || 'Follow the rhythm'}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginBottom: 32,
        marginTop: 16,
    },
    bubbleContainer: {
        height: 200,
        width: 200,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    guideCircle: {
        position: 'absolute',
        width: 180,
        height: 180,
        borderRadius: 90,
        borderWidth: 2,
        borderColor: '#E2E8F0',
        borderStyle: 'dashed',
    },
    blob: {
        position: 'absolute',
        borderRadius: 60,
    },
    blob1: {
        width: 125,
        height: 115,
    },
    blob2: {
        width: 115,
        height: 125,
    },
    bubble: {
        width: 120,
        height: 120,
        borderRadius: 60,
        opacity: 0.9,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 24,
        shadowOpacity: 0.3,
        elevation: 8,
    },
    textOverlay: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    phaseText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    patternLabel: {
        marginTop: 24,
        fontSize: 20,
        fontWeight: '700',
        color: '#1E293B',
        textAlign: 'center',
    },
    instruction: {
        marginTop: 8,
        fontSize: 16,
        fontWeight: '500',
        color: '#64748B',
        textAlign: 'center',
        paddingHorizontal: 32,
        lineHeight: 24,
    }
});
