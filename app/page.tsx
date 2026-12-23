import { BarChart3, Bot, FileText } from "lucide-react";
import Link from "next/link";
import { Sparkline } from "@/components/charts/sparkline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  { icon: BarChart3, title: "See your numbers", text: "Users, revenue and growth on one screen." },
  { icon: Bot, title: "Ask questions", text: "An AI assistant that explains your data in plain language." },
  { icon: FileText, title: "Share reports", text: "Turn a period of results into a written summary." },
];
const sample = [42, 45, 44, 51, 56, 61, 64, 70, 78];
const plans = [["Starter", "$0", "One workspace"], ["Team", "$19 / month", "Roles for your team"]];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <nav aria-label="Account" className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-semibold">
          <span className="grid size-8 place-items-center rounded-control bg-primary text-primary-foreground"><BarChart3 className="size-5" aria-hidden="true" /></span>
          InsightFlow AI
        </span>
        <Button asChild variant="ghost"><Link href="/login">Log in</Link></Button>
      </nav>
      <section className="relative py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -top-10 left-1/3 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative grid items-center gap-10 md:grid-cols-2">
         <div>
          <h1 className="text-4xl font-semibold md:text-5xl">Understand your business <span className="bg-linear-to-r from-primary to-primary-2 bg-clip-text text-transparent">without digging through spreadsheets</span></h1>
          <p className="my-6 max-w-xl text-muted">For founders, analysts and small business owners who want clear answers from their data. In development.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild><Link href="/signup">Create account</Link></Button>
            <Button asChild variant="ghost"><Link href="/dashboard">Open dashboard</Link></Button>
          </div>
         </div>
         <Card className="hidden max-w-sm justify-self-center shadow-lg shadow-primary/20 md:block">
           <p className="text-xs text-muted">Sample preview, not real data</p>
           <p className="mt-3 text-sm text-muted">Revenue</p>
           <p className="text-3xl font-semibold">$78,190</p>
           <Sparkline data={sample} />
           <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
             <div className="rounded-control bg-primary/10 p-3"><p className="text-muted">Users</p><p className="font-semibold">1,300</p></div>
             <div className="rounded-control bg-primary/10 p-3"><p className="text-muted">Growth</p><p className="font-semibold text-success">+7.2%</p></div>
           </div>
         </Card>
        </div>
      </section>
      <section aria-labelledby="features">
        <h2 id="features" className="mb-4 text-2xl font-semibold">What it is designed to do</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="transition-shadow hover:shadow-md">
              <span className="mb-3 grid size-10 place-items-center rounded-control bg-primary/10 text-primary"><Icon className="size-5" aria-hidden="true" /></span>
              <h3 className="font-semibold">{title}</h3><p className="mt-2 text-muted">{text}</p>
            </Card>
          ))}
        </div>
      </section>
      <section aria-labelledby="pricing" className="py-16">
        <h2 id="pricing" className="text-2xl font-semibold">Pricing</h2>
        <p className="mb-4 text-sm text-muted">Example plans. There are no payments in this version.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {plans.map(([name, price, detail]) => (
            <Card key={name} className={name === "Team" ? "border-primary shadow-lg shadow-primary/20" : undefined}>
              <h3 className="font-semibold">{name}</h3><p className="my-2 text-3xl">{price}</p><p className="mb-4 text-muted">{detail}</p>
              <Button asChild><Link href="/signup">Choose {name}</Link></Button>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
