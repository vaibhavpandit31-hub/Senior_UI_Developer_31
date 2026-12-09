"use client";

import useFetch from "@/hooks/useFetch";

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export default function ContactPage() {
  const [data] = useFetch<Todo[]>("https://jsonplaceholder.typicode.com/todos");

  return (
    <div className="mb-8 mt-8">
      <p>
        This is <b>Contact</b> page
      </p>

      {data.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
}
