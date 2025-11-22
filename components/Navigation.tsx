import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="border-b border-black pb-4">
      <div className="flex gap-4">
        <Link href="/" className="hover:underline">home</Link>
        <Link href="/blog" className="hover:underline">blog</Link>
        <Link href="/projects" className="hover:underline">projects</Link>
      </div>
    </nav>
  );
}
