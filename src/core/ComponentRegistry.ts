import { ComponentType } from 'react';

import { KnownComponent } from '../types/components';
import {
    HeroHeader,
    MoodTracker,
    JournalInput,
    SubmitAction,
    BreathingBubble,
    TriggerSelector,
    SuccessAnimation,
    Card,
    ProgressBar,
} from '../components';

type Registry = {
    [K in KnownComponent['type']]: ComponentType<any>;
};

export const componentRegistry: Registry = {
    hero_header: HeroHeader,
    mood_tracker: MoodTracker,
    journal_input: JournalInput,
    submit_action: SubmitAction,
    breathing_exercise: BreathingBubble,
    trigger_selector: TriggerSelector,
    success_animation: SuccessAnimation,
    card: Card,
    progress_bar: ProgressBar,
} as unknown as Registry;

export const getRegisteredComponent = (type: string) => {
    if (Object.prototype.hasOwnProperty.call(componentRegistry, type)) {
        return componentRegistry[type as keyof Registry];
    }
    return null;
};
