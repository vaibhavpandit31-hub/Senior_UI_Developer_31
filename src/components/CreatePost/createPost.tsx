"use client";

import React, { useState } from "react";

interface PostData {
    title: string;
    body: string;
    userId: number;
}

interface CreatedPost extends PostData {
    id: number;
}

export default function CreatePost() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const postData: PostData = {
            title,
            body,
            userId: 1
        };

        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/posts",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(postData)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to send data");
            }

            const result: CreatedPost = await response.json();
            console.log("Response from server:", result);
            console.log("Created Post ID:", result.id);
            alert("Data submitted successfully!");

        } catch (error: unknown) {
            console.error("Error:", error);
        }
    };

    return (
        <div>
            <h2>Create Post</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <br /><br />

                <textarea
                    placeholder="Enter description"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />

                <br /><br />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}