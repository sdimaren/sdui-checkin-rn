import { ScrollView, StyleSheet, Text, View, RefreshControl, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import { SDUIRenderer } from '../../core/SDUIRenderer';
import { ErrorBoundary } from '../../core/ErrorBoundary';
import { client } from '../../api/client';
import { SUBMIT_STEP, START_CHECK_IN } from '../../api/queries';
import { useCheckInStore } from './useCheckInStore';
import { ScreenLayout, ScreenLayoutSchema } from '../../types/components';

const useScreenLayout = () =>
  useQuery<any, Error, ScreenLayout>({
    queryKey: ['screenLayout', 'daily-check-in-pure'],
    queryFn: async () => {
      try {
        const data: any = await client.request(START_CHECK_IN);
        return data.startCheckIn;
      } catch (error) {
        console.error('GraphQL Request Failed:', error);
        throw error;
      }
    },
    select: (data) => {
      // Validate schema
      const result = ScreenLayoutSchema.safeParse(data);
      if (!result.success) {
        console.error('SDUI Validation Error:', result.error);
        // Fallback UI
        return {
          screenId: 'fallback-error',
          steps: [
            {
              id: 'error-step',
              title: 'Error',
              components: [
                {
                  type: 'hero_header',
                  props: {
                    title: 'Unable to load content',
                    subtitle: 'We received invalid data from the server.',
                  },
                },
              ],
            },
          ],
        };
      }
      return result.data;
    },
  });

export const DailyCheckInScreen = () => {
  const { data, isLoading, isError, refetch, isRefetching } = useScreenLayout();
  const queryClient = useQueryClient();
  const answers = useCheckInStore((state) => state.answers);
  const currentStepIndex = useCheckInStore((state) => state.currentStepIndex);
  const nextStep = useCheckInStore((state) => state.nextStep);
  const setTotalSteps = useCheckInStore((state) => state.setTotalSteps);
  const resetFlow = useCheckInStore((state) => state.resetFlow);

  useEffect(() => {
    if (data?.steps) {
      setTotalSteps(data.steps.length);
    }
  }, [data, setTotalSteps]);

  const mutation = useMutation({
    mutationFn: async (vars: { sessionId: string; stepId: string; data: any }) => {
      console.log('Sending mutation to server:', vars);
      const response: any = await client.request(SUBMIT_STEP, vars);
      console.log('Server response received:', response);
      return response.submitStep;
    },
    onSuccess: (newLayout) => {
      console.log('Updating layout with new steps:', newLayout.steps.length);

      queryClient.setQueryData(['screenLayout', 'daily-check-in-pure'], (oldData: ScreenLayout | undefined) => {
        if (!oldData) return newLayout;

        const updatedSteps = [...oldData.steps, ...newLayout.steps];

        setTotalSteps(updatedSteps.length);

        return {
          ...newLayout,
          steps: updatedSteps,
        };
      });

      setTimeout(() => {
        nextStep();
      }, 0);
    },
    onError: (error) => {
      console.error('Submission Failed:', error);
    }
  });

  const handleAction = (action: unknown) => {
    console.log('Action triggered:', JSON.stringify(action, null, 2));

    let normalizedAction = action;
    if (typeof action === 'string') {
      if (action === 'reset_flow') {
        normalizedAction = { type: 'network_request', mutation: 'resetFlow' };
      } else if (['next_step', 'submit'].includes(action)) {
        normalizedAction = {
          type: 'network_request',
          mutation: 'submitStep',
          payload: { stepId: data?.steps[currentStepIndex]?.id }
        };
      }
    }

    if (typeof normalizedAction === 'object' && normalizedAction !== null) {
      const typedAction = normalizedAction as { type: string; mutation?: string; payload?: any };

      if (typedAction.type === 'network_request') {
        const { mutation: mutationType, payload } = typedAction;

        if (mutationType === 'submitStep') {
          const stepId = payload?.stepId || data?.steps[currentStepIndex]?.id;

          if (!stepId) {
            console.warn('Cannot submit step: No step ID found');
            return;
          }

          mutation.mutate({
            sessionId: 'session-1', // TODO: real session ID
            stepId,
            data: answers,
          });
        }
        else if (mutationType === 'resetFlow') {
          console.log('Resetting flow');
          resetFlow();
          refetch();
        }
        else {
          console.warn('Unknown mutation type:', mutationType);
        }
      }
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.statusText}>Loading your check-in...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !data) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.centered}
          refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
        >
          <Text style={styles.statusText}>Unable to load the check-in experience.</Text>
          <Text style={styles.hintText}>Pull to retry.</Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
      >
        <ErrorBoundary>
          <SDUIRenderer steps={data.steps} onAction={handleAction} />
        </ErrorBoundary>
      </ScrollView>
      {mutation.isPending && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={'#FBBF24'} />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  scrollContent: {
    padding: 24,
    flexGrow: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F0F9FF',
  },
  statusText: {
    fontSize: 16,
    color: '#1E293B',
    textAlign: 'center',
  },
  hintText: {
    marginTop: 8,
    color: '#1E293B',
    opacity: 0.7,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  }
});
