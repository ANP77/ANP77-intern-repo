import {createElement} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {increment} from './CounterSlice';

function Counter() {
    // Connect redux to the Counter.js component
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    return createElement(
        'div',
        null,
        createElement('h1', null, `Count: ${count}`),
        createElement(
            'button',
            {onClick: () => dispatch(increment())},
            'Increment'
        )
    )
}   

export default Counter; 