"use client";

import React from "react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#F5F9FF] p-6 text-center text-[#0F172A]">
        <h1 className="text-2xl font-bold text-[#0A1F5C]">Application Error (500)</h1>
        <p className="mt-2 max-w-md text-sm text-[#5B6B8A]">
          An unexpected error occurred. Please retry or return to the ALTRANIX® homepage.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-[#0A3FA8] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reload Page
          </button>
          <a
            href="/"
            className="rounded-xl border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A1F5C]"
          >
            Go Home
          </a>
        </div>
      </body>
    </html>
  );
}
