import {configureStore} from '@reduxjs/toolkit';
import counterReducer from './CounterSlice';

// Create the Redux store and configure a slice for the counter state
export const store = configureStore({
    reducer: {
        counter: counterReducer,
    },
}); 

