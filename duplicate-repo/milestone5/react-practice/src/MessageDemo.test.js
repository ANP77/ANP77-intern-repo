/** @jest-environment jsdom */

import { createElement } from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import MessageDemo from './MessageDemo.js';

test('renders the welcome message', () => {
    render(createElement(MessageDemo));

    expect(screen.getByText('Welcome to Focus Bear!')).toBeInTheDocument();
});

test('changes the message when the button is clicked', async () => {
    const user = userEvent.setup();

    render(createElement(MessageDemo));

    await user.click(screen.getByRole('button', { name: 'Change Message' }));

    expect(screen.getByText('Have a productive day!')).toBeInTheDocument();
});