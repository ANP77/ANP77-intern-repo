import reducer, { increment, decrement, reset } from "./CounterSlice";

describe ('Counter reducer', () => {

    test('should return the initial state', () => {
        expect(reducer(undefined, {type: 'unknown'})).toEqual({ value:0})
    });

    test('should increment the counter', () => {
        const initialState = { value: 0};

        expect(reducer(initialState, increment())).toEqual({value: 1});
    });

    test('should decrement the counter', () => {
        const initialState = { value: 5};

        expect(reducer(initialState, decrement())).toEqual({value: 4});
    });

    test('should reset the counter', () => {
        const initialState = { value: 10};

        expect(reducer(initialState, reset())).toEqual({value: 0});
    });
});