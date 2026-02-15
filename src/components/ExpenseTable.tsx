import React from 'react';
import ExpenseRow from './ExpenseRow';

type Expense = {
  id: number;
  date: string;
  category: string;
  type: '入金' | '出金';
  amount: number;
};

type ExpenseTableProps = {
  expenses: Expense[];
  showLink?: boolean;
};

const ExpenseTable: React.FC<ExpenseTableProps> = ({ expenses, showLink = false }) => (
  <table border={1} cellPadding={5}>
    <thead>
      <tr>
        <th>日付</th>
        <th>カテゴリ</th>
        <th>金額</th>
      </tr>
    </thead>
    <tbody>
      {expenses.map((expense) => (
        <ExpenseRow key={expense.id} expense={expense} showLink={showLink} />
      ))}
    </tbody>
  </table>
);

export default ExpenseTable;
