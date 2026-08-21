"use client";

import { useState } from "react";

type ApiResult = {
  label: string;
  data: unknown;
};

const ENDPOINTS = [
  {
    key: "post",
    label: "Fetch a Post",
    description: "GET a random blog post",
    url: () =>
      `https://jsonplaceholder.typicode.com/posts/${randomId(100)}`,
  },
  {
    key: "user",
    label: "Fetch a User",
    description: "GET a random user profile",
    url: () =>
      `https://jsonplaceholder.typicode.com/users/${randomId(10)}`,
  },
  {
    key: "todo",
    label: "Fetch a Todo",
    description: "GET a random todo item",
    url: () =>
      `https://jsonplaceholder.typicode.com/todos/${randomId(200)}`,
  },
] as const;

function randomId(max: number) {
  return Math.floor(Math.random() * max) + 1;
}

export default function Home() {
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [result, setResult] = useState<ApiResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const callApi = async (endpoint: (typeof ENDPOINTS)[number]) => {
    setLoadingKey(endpoint.key);
    setError(null);
    try {
      const res = await fetch(endpoint.url());
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
      const data = await res.json();
      setResult({ label: endpoint.label, data });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setResult(null);
    } finally {
      setLoadingKey(null);
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans">
      <main className="flex w-full max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-3 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">
            Welcome 👋
          </h1>
          <p className="text-lg text-zinc-600">
            Click a button to call a mock API and see the response below.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {ENDPOINTS.map((endpoint) => (
            <button
              key={endpoint.key}
              type="button"
              onClick={() => callApi(endpoint)}
              disabled={loadingKey !== null}
              className="flex flex-col items-center gap-1 rounded-xl border border-zinc-200 bg-white px-5 py-4 text-center shadow-sm transition-colors hover:border-zinc-300 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="font-medium text-zinc-900">
                {loadingKey === endpoint.key ? "Loading…" : endpoint.label}
              </span>
              <span className="text-sm text-zinc-500">
                {endpoint.description}
              </span>
            </button>
          ))}
        </div>

        <div className="min-h-[10rem] rounded-xl border border-zinc-200 bg-white p-5">
          {error && (
            <p className="text-sm font-medium text-red-600">Error: {error}</p>
          )}

          {!error && !result && (
            <p className="text-sm text-zinc-400">
              The API response will appear here.
            </p>
          )}

          {!error && result && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-zinc-500">
                Response · {result.label}
              </p>
              <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-4 text-sm text-zinc-100">
                {JSON.stringify(result.data, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
