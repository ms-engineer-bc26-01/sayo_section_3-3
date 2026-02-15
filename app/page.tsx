// app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <div className="p-4">
      <h1>🏠 Home Page</h1>

      <nav>
        <ul className="space-y-2">
          <li>
            <Link href="/about" className="text-blue-600 underline">
              📘 About Page
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-blue-600 underline">
              📩 Contact Page
            </Link>
          </li>
          <li>
            <Link href="/expenses" className="text-blue-600 underline">
              👛 家計簿
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
