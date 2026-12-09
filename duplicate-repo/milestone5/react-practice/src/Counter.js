import {createElement} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {increment, selectCount} from './CounterSlice';

function Counter() {
    // Access the counter value using the selector function
    const count = useSelector(selectCount);
    const dispatch = useDispatch();

    return createElement(
        'div',
        null,
        createElement('h1', null, `Count : ${count}`),
        createElement(
            'button',
            {onClick: () => dispatch(increment())},
            'Increment'
        )
    )
}   

export default Counter; 