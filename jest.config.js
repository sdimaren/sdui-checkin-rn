const path = require('path');

module.exports = {
    preset: 'jest-expo',
    transformIgnorePatterns: [
        'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)',
    ],
    moduleDirectories: ['node_modules', path.join(__dirname, 'src')],
    testEnvironment: 'node', // jest-expo bootstraps the RN environment
    moduleNameMapper: {
        '^expo($|/.*)$': '<rootDir>/jest.expo-mock.js',
    },
};
