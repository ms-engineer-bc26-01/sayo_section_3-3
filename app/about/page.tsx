// app/about/page.tsx
import Link from 'next/link';

export default function About() {
  return (
    <div className="p-4">
      <h1>📘 About Page</h1>
      <Link href="/" className="text-blue-600 underline">
        ← 🏠 Home Page
      </Link>
    </div>
  );
}
