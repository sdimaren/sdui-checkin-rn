import { render, screen } from '@testing-library/react-native';
import { LayoutAnimation } from 'react-native';

import { SDUIRenderer } from '../src/core/SDUIRenderer';
import { ScreenLayout } from '../src/types/components';

jest.spyOn(LayoutAnimation, 'configureNext').mockImplementation(() => undefined as any);

describe('SDUIRenderer', () => {
    it('renders a valid layout correctly', () => {
        const mockSteps: ScreenLayout['steps'] = [
            {
                id: 'step-1',
                title: 'Test Step',
                components: [
                    {
                        type: 'hero_header',
                        props: { title: 'Test Header', subtitle: 'Test Subtitle' },
                    },
                    {
                        type: 'submit_action',
                        props: { title: 'Press Me' },
                    },
                ],
            },
        ];

        render(<SDUIRenderer steps={mockSteps} />);

        expect(screen.getByText('Test Header')).toBeTruthy();
        expect(screen.getByText('Test Subtitle')).toBeTruthy();
        expect(screen.getByText('Press Me')).toBeTruthy();
    });

    it('renders the Fallback Component for unknown types', () => {
        const mockSteps: ScreenLayout['steps'] = [
            {
                id: 'step-1',
                components: [
                    {
                        type: 'alien_feature',
                        props: { foo: 'bar' },
                    } as any,
                ],
            },
        ];

        render(<SDUIRenderer steps={mockSteps} />);

        expect(screen.getByText('Unsupported block')).toBeTruthy();
        expect(screen.getByText(/alien_feature/)).toBeTruthy();
    });
});
