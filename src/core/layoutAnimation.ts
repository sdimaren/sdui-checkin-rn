import { Platform, UIManager } from 'react-native';

let isEnabled = false;

export const enableLayoutAnimation = () => {
    if (isEnabled) {
        return;
    }

    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
        isEnabled = true;
    }
};

