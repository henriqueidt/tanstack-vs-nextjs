import Link from "next/link";

import type { DogBreedsPage } from "@/app/lib/dogs";
import { dogsHref } from "@/app/dogs/search-params";

type DogListProps = {
  data: DogBreedsPage;
  hypoallergenic?: boolean;
  sort: "asc" | "desc";
  page: number;
};

const filters: Array<{ label: string; value: boolean | undefined }> = [
  { label: "All", value: undefined },
  { label: "Hypoallergenic", value: true },
  { label: "Non-hypoallergenic", value: false },
];

export default function DogList({
  data,
  hypoallergenic,
  sort,
  page,
}: DogListProps) {
  const breeds = data.breeds
    .filter((b) =>
      hypoallergenic === undefined ? true : b.hypoallergenic === hypoallergenic,
    )
    .sort((a, b) =>
      sort === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name),
    );

  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(data.totalPages, page + 1);

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Dog breeds</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {data.totalRecords} breeds · page {page} of {data.totalPages}
          </p>
        </div>
        <Link
          href="/"
          className="rounded-full border border-black/[.08] px-4 py-2 text-sm font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
        >
          ← Home
        </Link>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div className="flex overflow-hidden rounded-full border border-black/[.08] dark:border-white/[.145]">
          {filters.map((filter) => {
            const selected = hypoallergenic === filter.value;
            return (
              <Link
                key={filter.label}
                href={dogsHref({ hypoallergenic: filter.value, sort, page })}
                aria-current={selected ? "true" : undefined}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  selected
                    ? "bg-foreground text-background"
                    : "hover:bg-black/[.04] dark:hover:bg-[#1a1a1a]"
                }`}
              >
                {filter.label}
              </Link>
            );
          })}
        </div>

        <Link
          href={dogsHref({
            hypoallergenic,
            sort: sort === "asc" ? "desc" : "asc",
            page,
          })}
          className="rounded-full border border-black/[.08] px-4 py-2 text-sm font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
        >
          Sort: {sort === "asc" ? "A → Z" : "Z → A"}
        </Link>
      </div>

      {breeds.length === 0 ? (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
          No breeds match this filter on this page.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {breeds.map((b) => (
            <li
              key={b.id}
              className="flex flex-col rounded-xl border border-black/[.08] p-5 dark:border-white/[.145]"
            >
              <div className="mb-2 flex items-center gap-2">
                <Link
                  href={`/dogs/${b.id}`}
                  className="text-lg font-semibold hover:underline"
                >
                  {b.name}
                </Link>
                {b.hypoallergenic && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    hypoallergenic
                  </span>
                )}
              </div>
              <p className="mb-4 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {b.description}
              </p>
              <span className="self-start rounded-full bg-sky-500/10 px-2 py-0.5 text-xs font-medium text-sky-700 dark:text-sky-400">
                lifespan {b.life.min}–{b.life.max} yrs
              </span>
            </li>
          ))}
        </ul>
      )}

      <nav
        aria-label="pagination"
        className="mt-10 flex items-center justify-center gap-3"
      >
        <PageLink
          href={dogsHref({ hypoallergenic, sort, page: prevPage })}
          disabled={page <= 1}
        >
          ← Previous
        </PageLink>
        <PageLink
          href={dogsHref({ hypoallergenic, sort, page: nextPage })}
          disabled={page >= data.totalPages}
        >
          Next →
        </PageLink>
      </nav>
    </section>
  );
}

function PageLink({
  href,
  disabled,
  children,
}: {
  href: `/dogs?${string}`;
  disabled: boolean;
  children: React.ReactNode;
}) {
  const className =
    "rounded-full border border-black/[.08] px-5 py-2 text-sm font-medium dark:border-white/[.145]";

  if (disabled) {
    return (
      <span aria-disabled className={`${className} opacity-40`}>
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={`${className} transition-colors hover:bg-black/[.04] dark:hover:bg-[#1a1a1a]`}
    >
      {children}
    </Link>
  );
}
