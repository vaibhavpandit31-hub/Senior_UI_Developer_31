"use client";

import { FormEvent, useEffect, useState } from "react";

interface Post {
    id: number;
    title: string;
    body: string;
    userId: number;
}

interface PostInput {
    title: string;
    body: string;
    userId: number;
}

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";
const POSTS_STORAGE_KEY = "my-next-app-posts-v2";
const LEGACY_POSTS_STORAGE_KEY = "my-next-app-posts";

const isPostArray = (value: unknown): value is Post[] =>
    Array.isArray(value) &&
    value.every(
        (post) =>
            post !== null &&
            typeof post === "object" &&
            typeof post.id === "number" &&
            typeof post.title === "string" &&
            typeof post.body === "string" &&
            typeof post.userId === "number"
    );

const persistPosts = (posts: Post[]) => {
    window.localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
};

const Posts = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [editingPost, setEditingPost] = useState<Post | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const loadPosts = async () => {
            try {
                const storedPosts = window.localStorage.getItem(POSTS_STORAGE_KEY);
                if (storedPosts !== null) {
                    const parsedPosts: unknown = JSON.parse(storedPosts);
                    if (!isPostArray(parsedPosts)) {
                        throw new Error("Saved posts are invalid.");
                    }
                    setPosts(parsedPosts);
                    return;
                }

                const response = await fetch(`${POSTS_URL}`, {
                    signal: controller.signal,
                });
                if (!response.ok) {
                    throw new Error("Could not load posts.");
                }
                const data: Post[] = await response.json();
                const legacyStoredPosts = window.localStorage.getItem(LEGACY_POSTS_STORAGE_KEY);
                let postsToSave = data;

                if (legacyStoredPosts !== null) {
                    const legacyPosts: unknown = JSON.parse(legacyStoredPosts);
                    if (!isPostArray(legacyPosts)) {
                        throw new Error("Saved posts are invalid.");
                    }

                    const legacyPostsById = new Map(legacyPosts.map((post) => [post.id, post]));
                    const deletedLegacyIds = new Set(
                        Array.from({ length: 10 }, (_, index) => index + 1)
                            .filter((id) => !legacyPostsById.has(id))
                    );
                    const fetchedIds = new Set(data.map((post) => post.id));
                    const createdPosts = legacyPosts.filter((post) => !fetchedIds.has(post.id));

                    postsToSave = [
                        ...createdPosts,
                        ...data
                            .filter((post) => !deletedLegacyIds.has(post.id))
                            .map((post) => legacyPostsById.get(post.id) ?? post),
                    ];
                }

                setPosts(postsToSave);
                persistPosts(postsToSave);
            } catch (requestError) {
                if (!controller.signal.aborted) {
                    setError(requestError instanceof Error ? requestError.message : "Could not load posts.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        void loadPosts();
        return () => controller.abort();
    }, []);

    const resetForm = () => {
        setTitle("");
        setBody("");
        setEditingPost(null);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSaving(true);
        setError("");

        const postInput: PostInput = {
            title: title.trim(),
            body: body.trim(),
            userId: editingPost?.userId ?? 1,
        };

        try {
            const response = await fetch(
                editingPost ? `${POSTS_URL}/${editingPost.id}` : POSTS_URL,
                {
                    method: editingPost ? "PUT" : "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(postInput),
                }
            );
            if (!response.ok) {
                throw new Error(`Could not ${editingPost ? "update" : "create"} the post.`);
            }

            const savedPost: Post = await response.json();
            if (editingPost) {
                const updatedPosts = posts.map((post) =>
                    post.id === editingPost.id ? { ...post, ...postInput } : post
                );
                persistPosts(updatedPosts);
                setPosts(updatedPosts);
            } else {
                const idIsAlreadyUsed = posts.some((post) => post.id === savedPost.id);
                const id = idIsAlreadyUsed
                    ? Math.max(0, ...posts.map((post) => post.id)) + 1
                    : savedPost.id;
                const updatedPosts = [{ ...savedPost, ...postInput, id }, ...posts];
                persistPosts(updatedPosts);
                setPosts(updatedPosts);
            }
            resetForm();
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : "Could not save the post.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleEdit = (post: Post) => {
        setEditingPost(post);
        setTitle(post.title);
        setBody(post.body);
        setError("");
    };

    const handleDelete = async (post: Post) => {
        setDeletingId(post.id);
        setError("");

        try {
            const response = await fetch(`${POSTS_URL}/${post.id}`, { method: "DELETE" });
            if (!response.ok) {
                throw new Error("Could not delete the post.");
            }
            const updatedPosts = posts.filter((item) => item.id !== post.id);
            persistPosts(updatedPosts);
            setPosts(updatedPosts);
            if (editingPost?.id === post.id) {
                resetForm();
            }
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : "Could not delete the post.");
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section className="mx-auto my-8 max-w-6xl px-4">
                <h1 className="mb-6 text-3xl font-bold">Posts</h1>

                <form onSubmit={handleSubmit} className="mb-8 rounded-lg border p-5">
                    <h2 className="mb-4 text-xl font-semibold">
                        {editingPost ? "Edit post" : "Create a post"}
                    </h2>
                    <div className="grid gap-4">
                        <label className="grid gap-1">
                            <span className="font-medium">Title</span>
                            <input
                                className="rounded border px-3 py-2"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                required
                            />
                        </label>
                        <label className="grid gap-1">
                            <span className="font-medium">Body</span>
                            <textarea
                                className="min-h-24 rounded border px-3 py-2"
                                value={body}
                                onChange={(event) => setBody(event.target.value)}
                                required
                            />
                        </label>
                    </div>
                    <div className="mt-4 flex gap-3">
                        <button
                            className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-60"
                            type="submit"
                            disabled={isSaving}
                        >
                            {isSaving ? "Saving..." : editingPost ? "Save changes" : "Create post"}
                        </button>
                        {editingPost && (
                            <button
                                className="rounded border px-4 py-2"
                                type="button"
                                onClick={resetForm}
                                disabled={isSaving}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>

                {error && (
                    <p className="mb-4 rounded bg-red-50 p-3 text-red-700" role="alert">
                        {error}
                    </p>
                )}

                {isLoading ? (
                    <p role="status">Loading posts...</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-3">ID</th>
                                    <th className="p-3">Title</th>
                                    <th className="p-3">Body</th>
                                    <th className="p-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {posts.map((post) => (
                                    <tr className="border-b align-top" key={post.id}>
                                        <td className="p-3">{post.id}</td>
                                        <td className="p-3">{post.title}</td>
                                        <td className="p-3">{post.body}</td>
                                        <td className="p-3">
                                            <div className="flex gap-2">
                                                <button
                                                    className="rounded border px-3 py-1"
                                                    type="button"
                                                    onClick={() => handleEdit(post)}
                                                    disabled={isSaving || deletingId !== null}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    className="rounded bg-red-700 px-3 py-1 text-white disabled:opacity-60"
                                                    type="button"
                                                    onClick={() => void handleDelete(post)}
                                                    disabled={deletingId !== null || isSaving}
                                                >
                                                    {deletingId === post.id ? "Deleting..." : "Delete"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {!posts.length && !isLoading && (
                                    <tr>
                                        <td className="p-3" colSpan={4}>No posts found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
        </section>
    );
};

export default Posts;
