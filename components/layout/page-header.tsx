export function PageHeader({ title, note }: { title: string; note: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-1 text-sm text-warning">{note}</p>
    </header>
  );
}
