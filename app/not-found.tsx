import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="my-3 text-muted">That page does not exist.</p>
      <Link href="/" className="text-primary">Go to the home page</Link>
    </main>
  );
}
