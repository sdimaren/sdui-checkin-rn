import { LayoutAnimation, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { KnownComponent } from '../../types/components';
import { useCheckInStore } from '../../features/check-in/useCheckInStore';
import { enableLayoutAnimation } from '../../core/layoutAnimation';

type TriggerSelectorProps = Extract<KnownComponent, { type: 'trigger_selector' }>['props'];

enableLayoutAnimation();

export const TriggerSelector = ({
    options = [],
    storageKey,
    label = 'What triggered this feeling?',
}: TriggerSelectorProps) => {
    const storedSelection = useCheckInStore(
        (state) => state.answers[storageKey] as string[] | undefined
    );
    const setAnswer = useCheckInStore((state) => state.setAnswer);
    const selected = storedSelection ?? [];

    const toggleOption = (option: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

        const nextValue = selected.includes(option)
            ? selected.filter((value) => value !== option)
            : [...selected, option];

        setAnswer(storageKey, nextValue);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipRow}
            >
                {options.map((option) => {
                    const isSelected = selected.includes(option);

                    return (
                        <Pressable
                            key={option}
                            onPress={() => toggleOption(option)}
                            style={[styles.chip, isSelected && styles.chipSelected]}
                            accessibilityRole="button"
                            accessibilityState={{ selected: isSelected }}
                        >
                            <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                                {option}
                            </Text>
                        </Pressable>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },
    label: {
        marginBottom: 12,
        fontSize: 16,
        fontWeight: '600',
        color: '#1E293B',
    },
    chipRow: {
        flexDirection: 'row',
        gap: 8,
        paddingRight: 8,
    },
    chip: {
        paddingHorizontal: 11,
        paddingVertical: 8,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#cbd5f5',
        backgroundColor: '#f8fafc',
    },
    chipSelected: {
        backgroundColor: '#FBBF24',
        borderColor: '#FBBF24',
    },
    chipText: {
        color: '#1E293B',
        fontWeight: '500',
    },
    chipTextSelected: {
        color: '#fff',
    },
});


