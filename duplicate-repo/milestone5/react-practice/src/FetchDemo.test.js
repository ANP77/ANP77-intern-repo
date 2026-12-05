/** @jest-environment jsdom */

import { createElement } from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import axios from 'axios';
import FetchDemo from './FetchDemo.js';

jest.mock('axios');

beforeEach(() => {
    jest.resetAllMocks();
});

test('fetches and displays data successfully', async () => {
    axios.get.mockResolvedValueOnce({
        data: {
            title: 'Test Post'
        }
    });

    render(createElement(FetchDemo));

    expect(await screen.findByText('Test Post')).toBeInTheDocument();

    expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts/1');
});

test('displays an error when the API request fails', async () => {
    axios.get.mockRejectedValueOnce(new Error('Network error'));

    render(createElement(FetchDemo));

    expect(await screen.findByText('Failed to fetch data')).toBeInTheDocument();
});