import { GraphQLClient } from 'graphql-request';
import { Platform } from 'react-native';

const API_URL = Platform.select({
    android: 'http://10.0.2.2:4000/',
    default: 'http://localhost:4000/',
});

export const client = new GraphQLClient(API_URL);
