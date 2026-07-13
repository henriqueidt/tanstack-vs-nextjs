import Link from "next/link";

import { fetchDogBreed } from "@/app/lib/dogs";

export default async function BreedPage(props: PageProps<"/dogs/[breedId]">) {
  const { breedId } = await props.params;
  const breed = await fetchDogBreed(breedId);

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-12">
      <Link
        href="/dogs?sort=asc&page=1"
        className="mb-8 inline-block rounded-full border border-black/[.08] px-4 py-2 text-sm font-medium transition-colors hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
      >
        ← Back to breeds
      </Link>

      <div className="mb-4 flex items-center gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">{breed.name}</h1>
        {breed.hypoallergenic && (
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            hypoallergenic
          </span>
        )}
      </div>

      <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
        {breed.description}
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <Stat
          label="Lifespan"
          value={`${breed.life.min}–${breed.life.max} yrs`}
        />
        <Stat
          label="Male weight"
          value={`${breed.maleWeight.min}–${breed.maleWeight.max} kg`}
        />
        <Stat
          label="Female weight"
          value={`${breed.femaleWeight.min}–${breed.femaleWeight.max} kg`}
        />
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/[.08] p-5 text-center dark:border-white/[.145]">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {label}
      </p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}
