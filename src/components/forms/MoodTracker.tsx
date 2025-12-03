import Slider from '@react-native-community/slider';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { KnownComponent } from '../../types/components';
import { useCheckInStore } from '../../features/check-in/useCheckInStore';

type MoodTrackerProps = Extract<KnownComponent, { type: 'mood_tracker' }>['props'];

export const MoodTracker = ({
  storageKey,
  label,
  min = 1,
  max = 10,
  step = 1,
  accessibilityLabel,
}: MoodTrackerProps) => {
  const fallbackValue = useMemo(() => Math.round((min + max) / 2), [min, max]);
  const value = useCheckInStore(
    (state) => (state.answers[storageKey] as number | undefined) ?? fallbackValue
  );
  const setAnswer = useCheckInStore((state) => state.setAnswer);

  const handleChange = (nextValue: number) => {
    setAnswer(storageKey, nextValue);
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <Slider
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        minimumTrackTintColor="#0ea5e9"
        maximumTrackTintColor="#cbd5e1"
        thumbTintColor="#0284c7"
        onValueChange={handleChange}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityRole="adjustable"
        accessibilityValue={{ min, max, now: value }}
      />
      <View style={styles.rangeRow}>
        <Text style={styles.rangeText}>{min}</Text>
        <Text style={styles.rangeText}>{max}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    color: '#1f2933',
    fontWeight: '500',
  },
  value: {
    color: '#0f172a',
    fontWeight: '600',
  },
  rangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rangeText: {
    color: '#475569',
    fontSize: 12,
  },
});
