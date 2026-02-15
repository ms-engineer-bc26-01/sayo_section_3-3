// app/contact/page.tsx
import Link from 'next/link';

export default function Contact() {
  return (
    <div className="p-4">
      <h1>📩 Contact Page</h1>
      <Link href="/" className="text-blue-600 underline">
        ← 🏠 Home Page
      </Link>
    </div>
  );
}
