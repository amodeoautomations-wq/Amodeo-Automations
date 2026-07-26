import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/80">
      <Container className="flex flex-col gap-4 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p>Amodeo Automations</p>
          <a href="mailto:amodeoautomations@gmail.com" className="transition-colors duration-200 hover:text-white">
            amodeoautomations@gmail.com
          </a>
        </div>
        <div className="flex flex-col gap-1 text-right sm:items-end">
          <a href="tel:+18885416125" className="transition-colors duration-200 hover:text-white">
            (888) 541-6125
          </a>
          <p>Serving Long Island, NY and surrounding areas.</p>
          <div className="mt-1 flex items-center gap-4">
            <a href="/privacy" className="transition-colors duration-200 hover:text-white">
              Privacy Policy
            </a>
            <a href="/terms" className="transition-colors duration-200 hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
