import Link from 'next/link';

type Expense = {
  id: number;
  date: string;
  category: string;
  type: '入金' | '出金';
  amount: number;
};

type Props = {
  expense: Expense;
  showLink?: boolean;
};

export default function ExpenseRow({ expense, showLink = false }: Props) {
  return (
    <tr>
      <td>
        {showLink ? (
          <Link href={`/expenses/${expense.id}`} className="text-blue-600 underline">
            {expense.date}
          </Link>
        ) : (
          expense.date
        )}
      </td>
      <td>{expense.category}</td>
      <td style={{ color: expense.type === '出金' ? 'red' : 'green' }}>
        ¥{expense.amount}
      </td>
    </tr>
  );
}
