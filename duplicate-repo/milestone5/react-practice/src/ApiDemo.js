import { createElement, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from './axiosInstance';

function ApiDemo() {
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const controllerRef = useRef(null);

    async function sendRequest() {
        // use AbortController to cancel the request if needed
        const controller = new AbortController();
        controllerRef.current = controller;

        setLoading(true);
        setMessage('');

        try {
            // Send a POST request to the API endpoint
            const response = await axiosInstance.post(
                '/posts',
                { title: 'Test Post', body: 'This is a test post.' },
                { signal: controller.signal },
            );
            console.log('Response:', response.data);
            setMessage('Request successful!');

            // Handle redirection based on the response data
            if (response.data.redirect === true) {
                navigate('/profile');
            }
        } catch (error) {
            if (error.code === 'ERR_CANCELED') {
                console.log('Request was canceled');
                setMessage('Request was canceled');
            } else if (error.code === 'ECONNABORTED') {
                console.log('Request timed out');
                setMessage('Request timed out');
            } else {
                console.error('Error:', error);
                setMessage(error.message);
            }
        } finally {
            setLoading(false);
            controllerRef.current = null;
        }
    }

    function cancelRequest() {
        if (controllerRef.current) {
            controllerRef.current.abort();
        }
    }

    return createElement(
        'div',
        { className: 'text-center m-5' },
        createElement('h2', { className: 'text-2xl font-bold' }, 'API Request Demo'),
        createElement(
            'button',
            { onClick: sendRequest, disabled: loading, className: 'bg-orange-500 text-white px-4 py-2 rounded-lg m-2' },
            loading ? 'Sending Request...' : 'Send Request'
        ),
        createElement(
            'button',
            { onClick: cancelRequest, disabled: !loading, className: 'bg-orange-500 text-white px-4 py-2 rounded-lg m-2' },
            'Cancel Request'
        ),
        createElement('p', null, message)
    );
}

export default ApiDemo;