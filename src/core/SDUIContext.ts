import { createContext, useContext, ReactNode } from 'react';
import { KnownComponent } from '../types/components';

type SDUIContextType = {
    renderComponents: (components: KnownComponent[]) => ReactNode;
    onAction?: (action: unknown, data?: any) => void;
};

const SDUIContext = createContext<SDUIContextType | null>(null);

export const useSDUI = () => {
    const context = useContext(SDUIContext);
    if (!context) {
        throw new Error('useSDUI must be used within an SDUIProvider');
    }
    return context;
};

export const SDUIProvider = SDUIContext.Provider;
