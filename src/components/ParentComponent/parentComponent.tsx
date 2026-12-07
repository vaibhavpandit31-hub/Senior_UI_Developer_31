"use client";

import ChildComponent from "./ChildComponent/childComponent";
import { useCallback, useMemo } from "react";

function ParentComponent() {
    const message = "Message from child component";
    
    // useMemo example
    const products = [500, 1000, 1500, 2000];
    const total = useMemo(() => {
        return products.reduce((sum, price) => sum + price, 0);
    }, [products]);

    // useCallback example
    const handleClick = useCallback(() => {
        console.log("Button clicked!");
    }, []);

    return (
        <div className="mt-5">
        <ChildComponent data={message} />
        <h1>Total: {total}</h1>
        <button onClick={handleClick}>Click me</button>
        </div>
    );
}

export default ParentComponent;