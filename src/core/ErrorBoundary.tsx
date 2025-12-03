import { Component, ReactNode } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';

type ErrorBoundaryProps = {
    children: ReactNode;
};

type ErrorBoundaryState = {
    hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = {
        hasError: false,
    };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: { componentStack: string }) {
        console.error('ErrorBoundary caught an error', error, info.componentStack);
    }

    handleRetry = () => {
        this.setState({ hasError: false });
    };

    render() {
        if (this.state.hasError) {
            return (
                <View style={styles.fallback}>
                    <Text style={styles.title}>Something went wrong.</Text>
                    <Text style={styles.subtitle}>Don't worry, your progress is saved.</Text>
                    <Pressable style={styles.button} onPress={this.handleRetry}>
                        <Text style={styles.buttonText}>Try Again</Text>
                    </Pressable>
                </View>
            );
        }

        return this.props.children;
    }
}

const styles = StyleSheet.create({
    fallback: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#F0F9FF',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#1E293B',
        opacity: 0.7,
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#FBBF24',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 999,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
    },
});

