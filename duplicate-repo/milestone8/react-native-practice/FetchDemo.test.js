import { render, screen } from '@testing-library/react-native';
import FetchDemo from './FetchDemo';

const originalFetch = global.fetch;

beforeEach(() => {
    global.fetch = jest.fn();
});

afterEach(() => {
    global.fetch = originalFetch;
});

test('fetches and displays data successfully', async () => {
    global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
            title: 'Test Post'
        })
    });

    await render(<FetchDemo />);

    expect(await screen.findByText('Test Post')).toBeTruthy();

    expect(global.fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts/1');
});

test('displays an error when the API request fails', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));

    await render(<FetchDemo />);

    expect(await screen.findByText('Failed to fetch data')).toBeTruthy();
});