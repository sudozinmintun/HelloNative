import { Platform } from 'react-native';
import { MD3LightTheme } from 'react-native-paper';

export const appTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,

        primary: Platform.OS === 'ios'
            ? '#2563EBCC'
            : '#2563EB',
        secondary: '#4F46E5',
        background: '#F8FAFC',  // app background
        surface: '#FFFFFF',     // cards, inputs
        outline: '#CBD5E1',     // borders
        text: '#0F172A',
    },
};
