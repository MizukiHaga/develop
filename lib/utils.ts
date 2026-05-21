// 汎用ユーティリティ
// `cn` は複数のクラス名を結合するシンプルなユーティリティです。
// 引数に false/null/undefined を渡すと無視されます。
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}

export default cn;
