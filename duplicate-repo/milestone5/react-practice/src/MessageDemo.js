import { createElement } from "react";
import { useState } from "react";

function MessageDemo() {
    const [message, setMessage] = useState('Welcome to Focus Bear!')

    return createElement (
        'div',
        null,
        createElement('p', null, message),
        createElement(
            'button',
            { onClick: () => setMessage('Have a productive day!') },
            'Change Message'
        )
    );
}

export default MessageDemo;