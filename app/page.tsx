import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  ["See your numbers", "Users, revenue and growth on one screen."],
  ["Ask questions", "An AI assistant that explains your data in plain language."],
  ["Share reports", "Turn a period of results into a written summary."],
];
const plans = [["Starter", "$0", "One workspace"], ["Team", "$19 / month", "Roles for your team"]];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <nav aria-label="Account" className="flex items-center justify-between">
        <span className="font-semibold">InsightFlow AI</span>
        <Button asChild variant="ghost"><Link href="/login">Log in</Link></Button>
      </nav>
      <section className="py-16">
        <h1 className="max-w-2xl text-4xl font-semibold md:text-5xl">Understand your business without digging through spreadsheets</h1>
        <p className="my-6 max-w-xl text-muted">For founders, analysts and small business owners who want clear answers from their data. In development: AI features are not live yet.</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild><Link href="/signup">Create account</Link></Button>
          <Button asChild variant="ghost"><Link href="/dashboard">Preview with sample data</Link></Button>
        </div>
      </section>
      <section aria-labelledby="features">
        <h2 id="features" className="mb-4 text-2xl font-semibold">What it is designed to do</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(([title, text]) => <Card key={title}><h3 className="font-semibold">{title}</h3><p className="mt-2 text-muted">{text}</p></Card>)}
        </div>
      </section>
      <section aria-labelledby="pricing" className="py-16">
        <h2 id="pricing" className="text-2xl font-semibold">Pricing</h2>
        <p className="mb-4 text-sm text-muted">Example plans. There are no payments in this version.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map(([name, price, detail]) => (
            <Card key={name}><h3 className="font-semibold">{name}</h3><p className="my-2 text-3xl">{price}</p><p className="mb-4 text-muted">{detail}</p><Button asChild><Link href="/signup">Choose {name}</Link></Button></Card>
          ))}
        </div>
      </section>
    </main>
  );
}
