import { z } from 'zod';

export const SDUIStyleSchema = z.object({
    backgroundColor: z.string().optional(),
    padding: z.number().optional(),
    paddingVertical: z.number().optional(),
    paddingHorizontal: z.number().optional(),
    margin: z.number().optional(),
    marginTop: z.number().optional(),
    marginBottom: z.number().optional(),
    borderRadius: z.number().optional(),
    borderWidth: z.number().optional(),
    borderColor: z.string().optional(),
    flex: z.number().optional(),
    width: z.union([z.string(), z.number()]).optional(),
    height: z.union([z.string(), z.number()]).optional(),
    alignItems: z.enum(['flex-start', 'center', 'flex-end', 'stretch']).optional(),
    justifyContent: z.enum(['flex-start', 'center', 'flex-end', 'space-between', 'space-around']).optional(),

    color: z.string().optional(),
    fontSize: z.number().optional(),
    fontWeight: z.enum(['normal', 'bold', '100', '200', '300', '400', '500', '600', '700', '800', '900']).optional(),
    textAlign: z.enum(['auto', 'left', 'right', 'center', 'justify']).optional(),
});

export type SDUIStyle = z.infer<typeof SDUIStyleSchema>;

const ComponentSchema: z.ZodType<any> = z.lazy(() => KnownComponentSchema);

export const KnownComponentSchema = z.union([
    z.object({
        type: z.literal('hero_header'),
        props: z.object({
            title: z.string(),
            subtitle: z.string().optional(),
            style: SDUIStyleSchema.optional(),
        })
    }),
    z.object({
        type: z.literal('mood_tracker'),
        props: z.object({
            storageKey: z.string(),
            label: z.string(),
            min: z.number().optional(),
            max: z.number().optional(),
            step: z.number().optional(),
            accessibilityLabel: z.string().optional(),
        })
    }),
    z.object({
        type: z.literal('journal_input'),
        props: z.object({
            storageKey: z.string(),
            label: z.string().optional(),
            placeholder: z.string().optional(),
            maxLength: z.number().optional(),
            suggestedPrompts: z.array(z.string()).optional(),
        })
    }),
    z.object({
        type: z.literal('breathing_exercise'),
        props: z.object({
            instruction: z.string().optional(),
            pattern: z.enum(['box', '4-7-8', 'coherence']).optional(),
        })
    }),
    z.object({
        type: z.literal('trigger_selector'),
        props: z.object({
            storageKey: z.string(),
            options: z.array(z.string()),
            label: z.string().optional(),
        })
    }),
    z.object({
        type: z.literal('success_animation'),
        props: z.object({
            message: z.string().optional(),
        })
    }),
    z.object({
        type: z.literal('submit_action'),
        props: z.object({
            title: z.string(),
            intent: z.enum(['primary', 'secondary']).optional(),
            style: SDUIStyleSchema.optional(),
            action: z.union([
                z.enum(['submit', 'next_step', 'prev_step', 'reset_flow']),
                z.object({
                    type: z.literal('network_request'),
                    mutation: z.string(),
                    payload: z.record(z.string(), z.unknown()).optional(),
                    onSuccess: z.literal('next_step').optional(),
                })
            ]).optional(),
            accessibilityLabel: z.string().optional(),
            accessibilityHint: z.string().optional(),
        })
    }),
    z.object({
        type: z.literal('card'),
        props: z.object({ style: SDUIStyleSchema.optional() }).optional(),
        children: z.array(ComponentSchema),
    }),
    z.object({
        type: z.literal('progress_bar'),
        props: z.object({
            current: z.number().optional(),
            total: z.number().optional(),
        }).optional(),
    }),
    z.object({
        type: z.string(),
        props: z.record(z.string(), z.unknown()).optional(),
    }),
]);

export type KnownComponent = z.infer<typeof KnownComponentSchema>;

export const ScreenLayoutSchema = z.object({
    screenId: z.string(),
    steps: z.array(z.object({
        id: z.string(),
        title: z.string().optional(),
        components: z.array(KnownComponentSchema),
    })),
});

export type LayoutStep = z.infer<typeof ScreenLayoutSchema>['steps'][number];
export type ScreenLayout = z.infer<typeof ScreenLayoutSchema>;
