
import { useState } from "react";

const useNumberInput = () => {
    const [value, setValue] = useState("");

    const onChange = (e) => {
        const inputValue = e.target.value;

        // Allow only numbers. we can use /^[a-zA-Z ]*$/ for text & space.
        if (/^\d*$/.test(inputValue)) {
            setValue(inputValue);
        }
    };

    return {
        value,
        onChange,
    };
};

export default useNumberInput;