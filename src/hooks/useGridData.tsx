import { useState, useEffect } from 'react';

type Row = {
  id: number;
  name: string;
  age: number;
};

function useGridData(key: string, initialValue: Row[] = []) {
  const isBrowser = typeof window !== 'undefined';

  const [data, setData] = useState<Row[]>(() => {
    if (!isBrowser) return initialValue;
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    if (isBrowser) {
      localStorage.setItem(key, JSON.stringify(data));
    }
  }, [key, data]);

  const addRow = (row: Omit<Row, 'id'>) => {
    const newRow = { ...row, id: Date.now() };
    setData((prev) => [...prev, newRow]);
  };

  const updateRow = (id: number, updated: Partial<Row>) => {
    setData((prev) => prev.map((r) => (r.id === id ? { ...r, ...updated } : r)));
  };

  const deleteRow = (id: number) => {
    setData((prev) => prev.filter((r) => r.id !== id));
  };

  return { data, addRow, updateRow, deleteRow };
}

export default useGridData;
