import { createElement, useState, useEffect } from 'react';
import axios from 'axios';

function FetchDemo() {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await axios.get(
                    'https://jsonplaceholder.typicode.com/posts/1'
                );

                setData(response.data);
            } catch (error) {
                setError('Failed to fetch data');
            }
        }

        fetchData();
    }, []);

    let message;

    if (error) {
        message = error;
    } else if (data) {
        message = data.title;
    } else {
        message = 'Loading...';
    }

    return createElement (
        'div',
        null,
        createElement('p', null, message)
    );
}

export default FetchDemo;