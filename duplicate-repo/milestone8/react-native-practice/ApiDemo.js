import { useState } from 'react';
import {View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import api from './api';

function ApiDemo() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function fetchData() {
        try {
            setLoading(true);
            setError('');

            console.log('Sending API request...');

            const response = await api.get('/posts/1');

            console.log('Response status:', response.status);
            console.log('Response data:', response.data);

            setData(response.data);
        } catch (err) {
            console.error('API request failed:', err.message);
            setError('Failed to fetch data. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            {error !== '' && <Text style={styles.error}>{error}</Text>}

            {data && <Text style={styles.message}>{data.title}</Text>}

            <Button style={styles.button} labelStyle={styles.buttonLabel} mode="contained" onPress={fetchData} disabled={loading}>
                {error ? 'Try Again' : 'Fetch Data'}
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: 10,
        margin: 20
    },
    message: {
        textAlign: 'center'
    },
    error: {
        color: 'red',
        textAlign: 'center'
    },
    button: {
        backgroundColor: '#ea580c',
        borderRadius: 20
    },
    buttonLabel: {
        color: 'white'
    }
});

export default ApiDemo; 