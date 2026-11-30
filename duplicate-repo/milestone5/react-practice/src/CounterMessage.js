import { createElement } from "react";
import { useSelector } from "react-redux";
import { selectCount } from "./CounterSlice";

function CounterMessage() {
    const counter = useSelector(selectCount);

    // Display different messages based on the counter value
    let message;

    if (counter === 0) {
        message = 'The counter is at 0';
    } else if (counter < 5) {
        message = 'The counter is less than 5';
    } else if (counter < 10) {
        message = 'The counter has reached 5 or more';
    } else {
        message = 'The counter has reached 10 or more';
    }

    return createElement (
        'div',
        {className: "text-center font-bold"},
        message
    );
}

export default CounterMessage;