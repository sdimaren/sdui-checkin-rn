import { ComponentType } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { LayoutStep, KnownComponent } from '../types/components';
import { useCheckInStore } from '../features/check-in/useCheckInStore';
import { enableLayoutAnimation } from './layoutAnimation';
import { getRegisteredComponent } from './ComponentRegistry';
import { SDUIProvider } from './SDUIContext';

enableLayoutAnimation();

type SDUIRendererProps = {
    steps: LayoutStep[];
    onAction?: (action: unknown, data?: any) => void;
};

const ComponentListRenderer = ({ components }: { components: KnownComponent[] }) => {
    return (
        <>
            {components.map((component, idx) => {
                const RegisteredComponent = getRegisteredComponent(component.type);
                if (!RegisteredComponent) return null;

                const ComponentToRender = RegisteredComponent as ComponentType<any>;
                const children = 'children' in component ? component.children : undefined;

                return (
                    <ComponentToRender
                        key={`${component.type}-${idx}`}
                        {...component.props}
                        children={children}
                    />
                );
            })}
        </>
    );
};

export const SDUIRenderer = ({ steps, onAction }: SDUIRendererProps) => {
    const currentStepIndex = useCheckInStore((state) => state.currentStepIndex);
    const currentStep = steps[currentStepIndex] || steps[0];

    const renderComponents = (components: KnownComponent[]) => (
        <ComponentListRenderer components={components} />
    );

    if (!currentStep) {
        return (
            <View style={styles.center}>
                <Text>Step not found</Text>
            </View>
        );
    }

    return (
        <SDUIProvider value={{ renderComponents, onAction }}>
            <View style={styles.container}>
                <ComponentListRenderer components={currentStep.components} />
            </View>
        </SDUIProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
