"use client";

import { useEffect, useState } from "react";

interface GraphQLQueryProps {
    endpoint: string;
    query: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null;

const isRecordArray = (value: unknown): value is Record<string, unknown>[] =>
    Array.isArray(value) && value.length > 0 && value.every(isRecord);

const getRows = (data: unknown): Record<string, unknown>[] | null => {
    if (!isRecord(data)) {
        return null;
    }

    return Object.values(data).find(isRecordArray) ?? null;
};

const formatCell = (value: unknown) =>
    typeof value === "object" && value !== null
        ? JSON.stringify(value)
        : String(value ?? "");

const GraphQLQuery = ({ endpoint, query }: GraphQLQueryProps) => {
    const [data, setData] = useState<unknown>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const rows = getRows(data);
    const columns = rows ? Object.keys(rows[0]) : [];

    useEffect(() => {
        const controller = new AbortController();

        const fetchGraphQL = async () => {
            setIsLoading(true);
            setError("");

            try {
                const response = await fetch(endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ query }),
                    signal: controller.signal,
                });
                if (!response.ok) {
                    throw new Error(`GraphQL request failed with status ${response.status}.`);
                }

                const result: unknown = await response.json();
                if (!isRecord(result)) {
                    throw new Error("The GraphQL server returned an invalid response.");
                }
                if (Array.isArray(result.errors) && result.errors.length > 0) {
                    const messages = result.errors.map((item) =>
                        isRecord(item) && typeof item.message === "string"
                            ? item.message
                            : "GraphQL request failed."
                    );
                    throw new Error(messages.join(" "));
                }
                if (!("data" in result)) {
                    throw new Error("The GraphQL response did not contain data.");
                }

                setData(result.data);
            } catch (requestError) {
                if (!controller.signal.aborted) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : "Could not fetch GraphQL data."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        void fetchGraphQL();
        return () => controller.abort();
    }, [endpoint, query]);

    return (
        <section className="mx-auto my-8 max-w-6xl px-4">
            <h2 className="mb-4 text-2xl font-bold">GraphQL data</h2>
            {error && (
                <p className="mb-4 rounded bg-red-50 p-3 text-red-700" role="alert">
                    {error}
                </p>
            )}
            {isLoading ? (
                <p role="status">Loading GraphQL data...</p>
            ) : rows ? (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead>
                            <tr className="border-b">
                                {columns.map((column) => (
                                    <th className="p-3" key={column}>{column}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, rowIndex) => (
                                <tr
                                    className="border-b"
                                    key={String(row.id ?? row.code ?? rowIndex)}
                                >
                                    {columns.map((column) => (
                                        <td className="p-3" key={column}>
                                            {formatCell(row[column])}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : data !== null ? (
                <pre className="overflow-x-auto rounded border bg-gray-50 p-4 text-sm">
                    {JSON.stringify(data, null, 2)}
                </pre>
            ) : null}
        </section>
    );
};

export default GraphQLQuery;
