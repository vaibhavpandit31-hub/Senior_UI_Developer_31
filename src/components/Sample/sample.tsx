"use client";
import { useState } from "react";
import styles from "./sample.module.css";
import useNumberInput from "../../hooks/useNumberInput";

export default function Sample() {

    const [isToggled, setIsToggled] = useState(false);
    //const [isToggled, setIsToggled] = useState<boolean | null>(null);
    function toggle() {
        setIsToggled(!isToggled);
        //setIsToggled((prev) => (prev === null ? true : !prev));
    }
    const numberInput = useNumberInput();
    return (
        <><div className="text-center">
            <h1>Welcome Pune </h1>
            <button onClick={toggle} className={styles.btnName}>Toggle</button>
            {isToggled ? <p>Yes</p> : <p>No</p>}
        </div>
        <div className={styles.inputContainer}>
                <input
                    type="text"
                    value={numberInput.value}
                    onChange={numberInput.onChange}
                    placeholder="Enter number" />
        </div></>
    );
}