"use client";

import React, { useEffect, useState } from 'react';
import useGridData from '@/hooks/useGridData';
import styles from './grid.module.css';

type Row = {
  id: number;
  name: string;
  age: number;
};

const Grid: React.FC = () => {
  const [hasMounted, setHasMounted] = useState(false);
  const { data, addRow, updateRow, deleteRow } = useGridData('gridData');

  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(0);

  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editAge, setEditAge] = useState<number>(0);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleAdd = () => {
    if (name && age > 0) {
      addRow({ name, age });
      setName('');
      setAge(0);
    }
  };

  const startEdit = (row: Row) => {
    setEditId(row.id);
    setEditName(row.name);
    setEditAge(row.age);
  };

  const saveEdit = (id: number) => {
    updateRow(id, { name: editName, age: editAge });
    setEditId(null);
  };

  if (!hasMounted) return null;

  return (
    <div>
      <h2>Simple Grid</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      <input
        value={age}
        type="number"
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Age"
      />
      <button onClick={handleAdd}>Add Row</button>

      <table className={styles.table} cellPadding={5} style={{ marginTop: '1rem' }}>
        <thead>
          <tr>
            <th>Name</th><th>Age</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id}>
              {editId === row.id ? (
                <>
                  <td>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editAge}
                      onChange={(e) => setEditAge(Number(e.target.value))}
                    />
                  </td>
                  <td>
                    <button onClick={() => saveEdit(row.id)}>Save</button>
                    <button onClick={() => setEditId(null)}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{row.name}</td>
                  <td>{row.age}</td>
                  <td>
                    <button onClick={() => startEdit(row)}>Edit</button>
                    <button onClick={() => deleteRow(row.id)}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Grid;

