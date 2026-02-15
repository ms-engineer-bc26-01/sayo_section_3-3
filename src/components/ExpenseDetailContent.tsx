// src/components/ExpenseDetailContent.tsx
type Expense = {
  id: number;
  date: string;
  category: string;
  type: '入金' | '出金';
  amount: number;
};

type Props = {
  expense: Expense;
};

export default function ExpenseDetailContent({ expense }: Props) {
  return (
    <div className="p-4 border rounded">
      <h1>📄 詳細情報</h1>
      <p>日付: {expense.date}</p>
      <p>カテゴリ: {expense.category}</p>
      <p>種類: {expense.type}</p>
      <p>金額: ¥{expense.amount}</p>
    </div>
  );
}
