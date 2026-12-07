
import Layout from "@/components/Layout/layout";
import useFetch from "@/hooks/useFetch";

type Todo = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
};

const Contact = () => {
    const [data] = useFetch<Todo[]>("https://jsonplaceholder.typicode.com/todos");

    return (
        <Layout>
            <div className="mb-8 mt-8">
                <p>
                    This is <b>Contact</b> page
                </p>

                {data.map((item) => (
                    <p key={item.id}>{item.title}</p>
                ))}
            </div>
        </Layout>
    );
};

export default Contact;