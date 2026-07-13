export default function Loading() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <div className="mb-8 h-9 w-48 animate-pulse rounded bg-black/[.06] dark:bg-white/[.08]" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <li
            key={i}
            className="h-44 animate-pulse rounded-xl bg-black/[.04] dark:bg-white/[.06]"
          />
        ))}
      </ul>
    </section>
  );
}
