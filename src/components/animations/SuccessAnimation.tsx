import { StyleSheet, Text, View } from 'react-native';
import LottieView from 'lottie-react-native';

import { KnownComponent } from '../../types/components';

type SuccessAnimationProps = Extract<KnownComponent, { type: 'success_animation' }>['props'];

const confettiSource = require('../../../assets/confetti.lottie');

export const SuccessAnimation = ({
    message = "You're all set. Great job today!",
}: SuccessAnimationProps) => {
    return (
        <View style={styles.container}>
            <LottieView
                autoPlay
                loop
                source={confettiSource}
                style={styles.animation}
            />
            <Text style={styles.message}>{message}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginBottom: 24,
    },
    animation: {
        width: 220,
        height: 220,
    },
    message: {
        marginTop: 24,
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
        color: '#1E293B',
    },
});


