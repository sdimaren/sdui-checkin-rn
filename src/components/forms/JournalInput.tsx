import { StyleSheet, Text, TextInput, View, Pressable } from 'react-native';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';
import { KnownComponent } from '../../types/components';
import { useCheckInStore } from '../../features/check-in/useCheckInStore';

type JournalInputProps = Extract<KnownComponent, { type: 'journal_input' }>['props'];

export const JournalInput = ({
  storageKey,
  label = 'Notes',
  placeholder = 'How are you feeling?',
  maxLength = 280,
  suggestedPrompts,
}: JournalInputProps) => {
  const value = useCheckInStore(
    (state) => (state.answers[storageKey] as string | undefined) ?? ''
  );
  const setAnswer = useCheckInStore((state) => state.setAnswer);

  const handlePromptPress = (prompt: string) => {
    const newValue = value ? `${value}\n${prompt} ` : `${prompt} `;
    setAnswer(storageKey, newValue);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      {suggestedPrompts && suggestedPrompts.length > 0 && (
        <View style={styles.promptsContainer}>
          {suggestedPrompts.map((prompt, index) => (
            <Animated.View
              key={index}
              entering={FadeInDown.delay(index * 100).springify()}
              exiting={FadeOut}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.promptChip,
                  pressed && styles.promptChipPressed,
                ]}
                onPress={() => handlePromptPress(prompt)}
                accessibilityRole="button"
                accessibilityLabel={`Use sentence starter: ${prompt}`}
              >
                <Text style={styles.promptText}>{prompt}</Text>
              </Pressable>
            </Animated.View>
          ))}
        </View>
      )}

      <TextInput
        style={styles.input}
        value={value}
        placeholder={placeholder}
        multiline
        maxLength={maxLength}
        onChangeText={(text) => setAnswer(storageKey, text)}
        accessibilityLabel={label}
        accessibilityHint={`Enter up to ${maxLength} characters`}
      />
      <Text style={styles.counter}>
        {value.length}/{maxLength}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 8,
    color: '#1f2933',
    fontWeight: '500',
  },
  promptsContainer: {
    marginBottom: 16,
    gap: 8,
  },
  promptChip: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  promptChipPressed: {
    backgroundColor: '#F1F5F9',
    borderColor: '#FBBF24',
    transform: [{ scale: 0.99 }],
  },
  promptText: {
    fontSize: 15,
    color: '#334155',
    fontWeight: '500',
  },
  input: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    padding: 16,
    textAlignVertical: 'top',
    backgroundColor: '#fff',
    fontSize: 16,
    lineHeight: 24,
  },
  counter: {
    marginTop: 4,
    alignSelf: 'flex-end',
    color: '#94a3b8',
    fontSize: 12,
  },
});
