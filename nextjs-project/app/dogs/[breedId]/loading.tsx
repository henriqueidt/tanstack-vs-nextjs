export default function Loading() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <div className="mb-8 h-9 w-36 animate-pulse rounded-full bg-black/[.06] dark:bg-white/[.08]" />
      <div className="mb-4 h-10 w-72 animate-pulse rounded bg-black/[.06] dark:bg-white/[.08]" />
      <div className="mb-2 h-4 w-full max-w-3xl animate-pulse rounded bg-black/[.04] dark:bg-white/[.06]" />
      <div className="h-4 w-2/3 max-w-3xl animate-pulse rounded bg-black/[.04] dark:bg-white/[.06]" />
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div
            key={i}
            className="h-24 animate-pulse rounded-xl bg-black/[.04] dark:bg-white/[.06]"
          />
        ))}
      </div>
    </section>
  );
}
