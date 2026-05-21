import { NextResponse } from "next/server";

import prisma from "@/app/lib/prisma";


export async function GET_login(req: Request) {
  const { email, password } = await req.json();
  // サーバー側での処理:
  // 1) リクエストボディから `email` / `password` を受け取る
  // 2) 必須チェック（簡易）を行う
  if (!email || !password) {
    return NextResponse.json({ message: "email and password are required" }, { status: 400 });
  }

  // 3) DB問い合わせ: Prisma を使って該当の Member レコードを検索
  //    - ここで実際にデータベースから値を取り出して検証している
  //    - 実運用ではパスワードはハッシュ化して比較すること（この例は簡易）
  const member = await prisma.member.findFirst({
    where: {
      email,
      password,
    },
    // 返却するフィールドだけ選択（select）して最小限の情報を返す
    select: {
      id: true,
      email: true,
      name: true,
      job: true,
      year: true,
    },
  });

  // 4) DBに該当レコードが無ければ認証失敗として 401 を返す
  if (!member) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }

  // 5) 認証成功時は member を返す（セッションやトークン発行をここで行うのが一般的）
  return NextResponse.json(member);
}
export async function GET_member_Info(req: Request) {
  
}