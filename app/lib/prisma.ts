import { PrismaClient } from "../generated/prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

// Prisma Client の生成・シングルトン化
// 注意: Prisma Client はサーバー（Node）側で動作するため、ブラウザのクライアントコードから
// 直接呼び出してはいけません。APIルートやサーバーコンポーネント内で利用してください。
const prisma = global.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") global.prisma = prisma;

export default prisma;