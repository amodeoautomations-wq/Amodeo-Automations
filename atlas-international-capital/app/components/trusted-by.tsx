const partners = [
  "Global Institutions",
  "Private Clients",
  "Corporate Banking",
  "Investment Partners",
];

export function TrustedBy() {
  return (
    <section className="mt-8 border-t border-white/10 pt-8">
      <div className="flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.68rem] uppercase tracking-[0.34em] text-slate-500">
          Trusted by
        </p>
        <div className="flex flex-wrap gap-4 lg:gap-8">
          {partners.map((partner) => (
            <span key={partner} className="tracking-[0.24em] text-slate-300">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
