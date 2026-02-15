// app/api/expenses/route.ts

import { NextResponse } from 'next/server';

type Expense = {
  id: number;
  date: string;
  category: string;
  type: '入金' | '出金';
  amount: number;
};

// モックデータ（固定データ）
const expenses: Expense[] = [
  { id: 1, date: '2026-02-01', category: '食費', type: '出金', amount: 1200 },
  { id: 2, date: '2026-02-02', category: '交通費', type: '出金', amount: 450 },
  { id: 3, date: '2026-02-03', category: '娯楽', type: '出金', amount: 3000 },
  { id: 4, date: '2026-02-04', category: '給料', type: '入金', amount: 300000 },
  { id: 5, date: '2026-03-01', category: '食費', type: '出金', amount: 1500 },
  { id: 6, date: '2026-03-05', category: '給料', type: '入金', amount: 300000 },
];

// GET リクエストでデータを返す
export async function GET() {
  return NextResponse.json(expenses);
}
