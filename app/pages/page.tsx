"use client" 
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";

export default function Functions() {
  const route = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <main className="w-full max-w-2xl rounded-lg bg-white p-8 shadow-md">
        <h1>Welcome</h1>

      </main>
    </div>
  );
}