import { StyleSheet, View, ViewStyle } from 'react-native';
import { KnownComponent, SDUIStyle } from '../../types/components';
import { useSDUI } from '../../core/SDUIContext';

type CardProps = {
    children: KnownComponent[];
    style?: SDUIStyle;
};

export const Card = ({ children, style }: CardProps) => {
    const { renderComponents } = useSDUI();

    const overrideStyle = style as ViewStyle;

    return (
        <View style={[styles.card, overrideStyle]}>
            {renderComponents(children)}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        marginTop: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        minHeight: 300,
        justifyContent: 'flex-start',
    },
});
