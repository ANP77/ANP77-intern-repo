import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import * as Sentry from '@sentry/react-native';

function LoggingDemo() {

    function simulateError() {
        Sentry.captureException(new Error('First error'));
    }

    return (
        <View>
            <Button mode="contained" onPress={simulateError}>Try!</Button>
        </View>
    );
}

export default LoggingDemo;