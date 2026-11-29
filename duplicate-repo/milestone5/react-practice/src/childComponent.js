import { createElement, memo } from 'react';

// Child component that receives the incrementCount function as a prop
function ChildComponent({ onIncrement }) {
    console.log('Child Component rendered');
    return createElement(
        'button', 
        { 
            onClick: onIncrement,
            className: 'bg-orange-500 text-white px-4 py-2 rounded-lg m-2'
        }, 
        'Increment Count'
    );
}

export default memo(ChildComponent);