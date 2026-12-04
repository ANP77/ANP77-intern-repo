import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

function FetchDemo() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/posts/1'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }

                const result = await response.json();
                setData(result);
            } catch (error) {
                setError('Failed to fetch data');
            }
        }

        fetchData();
    }, []);

    let message;

    if (error) {
        message = <Text>{error}</Text>;
    } else if (data) {
        message = <Text>{data.title}</Text>;
    } else {
        message = <Text>Loading...</Text>;
    }

    return (
        <View>
            {message}
        </View>
    );
}

export default FetchDemo;