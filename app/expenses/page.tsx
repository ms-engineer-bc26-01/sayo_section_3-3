'use client';

import useSWR from 'swr';
import ExpenseTable from '../../src/components/ExpenseTable';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ExpenseListPage() {
  const { data: expenses, error } = useSWR('/api/expenses', fetcher);

  if (error) return <div>データ取得に失敗しました</div>;
  if (!expenses) return <div>読み込み中…</div>;

  const total = expenses.reduce(
    (sum: number, e: any) =>
      e.type === '入金' ? sum + e.amount : sum - e.amount,
    0
  );

  return (
    <div>
      <h1>👛 家計簿一覧</h1>

      <ExpenseTable expenses={expenses} showLink={true} />

      <p>入金・出金の差額: ¥{total}</p>
    </div>
  );
}
