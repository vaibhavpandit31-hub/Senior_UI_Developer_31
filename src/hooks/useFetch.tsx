import { useState, useEffect } from "react";

const useFetch = <T = any[]>(url: string): [T] => {
    const [data, setData] = useState<T>([] as T);
  
    useEffect(() => {
      fetch(url)
        .then((res) => res.json())
        .then((json) => setData(json));
    }, [url]);
  
    return [data];
  };

export default useFetch;