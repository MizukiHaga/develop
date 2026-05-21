"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { id } from "zod/v4/locales";


export default function Home() {
  
  const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
  });
  const router = useRouter();

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const successLogin = () => {
    router.push("/pages?id=" + id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      setErrors({
        email: !email ? "Email is required" : "",
        password: !password ? "Password is required" : "",
      });
      alert("Login failed: Email and password are required");
      return;
    }
    
    loginSchema.parse({ email, password }); // 入力のバリデーション（Zodを使用）

    // クライアント側での処理:
    // - フォーム入力を収集
    // - サーバーの認証API(`/api/auth/login`)へ送信
    //   （サーバー側でDB照合と検証を行うため、ブラウザ側では直接Prismaを使わない）
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id,email, password }),
    });

    if (!response.ok) {
      setErrors({
        email: "Invalid email or password",
        password: "Invalid email or password",
      });
      alert("Login failed: Invalid email or password");
      return;
    }
    console.log("Login successful");
    successLogin();
  };
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <main className="w-full max-w-2xl rounded-lg bg-white p-8 shadow-md">
        <h1 className="text-4xl font-bold text-center">
          SOS for SKK
        </h1><br /> 
        <p className="mt-3 text-2xl text-center">
          SKK関係者のための安否確認システム
        </p><br />
        <form onSubmit={handleSubmit} className="mt-6">
          <div className="mt-6 flex w-full max-w-md flex-col gap-4">
              <div className="flex items-center gap-3">
                <label htmlFor="email" className="w-24 text-left font-medium">
                  Email:
                </label>
                <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email."
                className="h-10 flex-1 rounded-md border border-zinc-300 px-3 text-left outline-none focus:border-zinc-500"
                required
              />
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="password" className="w-24 text-left font-medium">
                Password:
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password."
                className="h-10 flex-1 rounded-md border border-zinc-300 px-3 text-left outline-none focus:border-zinc-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-fit self-end rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Login
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

// // import: プロジェクト設定によりパスを調整してください
// import prisma from 'app/lib/prisma' // 例: '@/lib/prisma' や '../../lib/prisma'

// // Insert (Create)
// async function createUser() {
//   const user = await prisma.user.create({
//     data: {
//       name: 'Taro',
//       email: 'taro@example.com',
//       // relations や JSON, Date 等もここに入る
//     },
//   })
//   return user
// }

// // Read (Find many / Find unique)
// async function getUsers() {
//   return await prisma.user.findMany()
// }
// async function getUserById(id: number) {
//   return await prisma.user.findUnique({ where: { id } })
// }

// // Update
// async function updateUser(id: number, data: { name?: string; email?: string }) {
//   return await prisma.user.update({
//     where: { id },
//     data,
//   })
// }

// // Delete
// async function deleteUser(id: number) {
//   return await prisma.user.delete({ where: { id } })
// }

// // Upsert（存在すれば更新、なければ挿入）
// async function upsertUser(email: string, createData: any, updateData: any) {
//   return await prisma.user.upsert({
//     where: { email },
//     create: createData,
//     update: updateData,
//   })
// }

// // トランザクションの例
// async function transferCredits(fromId: number, toId: number, amount: number) {
//   return await prisma.$transaction(async (tx) => {
//     const from = await tx.user.update({
//       where: { id: fromId },
//       data: { credits: { decrement: amount } },
//     })
//     const to = await tx.user.update({
//       where: { id: toId },
//       data: { credits: { increment: amount } },
//     })
//     return { from, to }
//   })
// }

// // 使用例（簡易）
// async function example() {
//   const inserted = await createUser()
//   const users = await getUsers()
//   const one = await getUserById(inserted.id)
//   const updated = await updateUser(inserted.id, { name: 'Taro Yamada' })
//   const deleted = await deleteUser(inserted.id)
// }