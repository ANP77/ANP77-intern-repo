import {createElement, useState, useCallback} from 'react';
import ChildComponent from './childComponent';

// Parent component that demonstrates the use of useCallback 
function CallbackDemo() {
    const [count, setCount] = useState(0);
    const [testCount, setTextCount] = useState(0);

    console.log('Parent Component rendered');

    // cache the function reference using useCallback to prevent unnecessary re-renders of the child component
    const incrementCount = useCallback(() => {
        setCount(prevCount => prevCount + 1)
    }, []);

    return createElement(
        'div',
        { className: 'text-center m-25' },
        createElement('h2', { className: 'text-2xl font-bold' }, 'useCallback Demo'),
        createElement('div', null, `Count: ${count}`),
        createElement('div', null, `Test Count: ${testCount}`),
        // Pass the incrementCount function to the child component as a prop
        createElement(ChildComponent, { onIncrement: incrementCount }),
        createElement(
            'button',
            {
                onClick: () => setTextCount(testCount + 1),
                className: 'bg-orange-500 text-white px-4 py-2 rounded-lg m-2',
            },
            'Re-render Parent'
        )
    );
}

export default CallbackDemo;