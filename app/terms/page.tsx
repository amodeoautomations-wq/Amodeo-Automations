import { Container } from "@/components/ui/Container";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Container className="py-24 sm:py-28 lg:py-32">
        <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-500">TERMS OF SERVICE</p>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          This page is a placeholder for Amodeo Automations&apos; terms of service. Contact us at amodeoautomations@gmail.com for details.
        </p>
      </Container>
    </main>
  );
}
