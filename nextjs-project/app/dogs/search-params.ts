import { z } from "zod";

const dogSearchSchema = z.object({
  hypoallergenic: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional()
    .catch(undefined),
  sort: z.enum(["asc", "desc"]).catch("asc"),
  page: z.coerce.number().int().positive().catch(1),
});

export type DogSearch = z.infer<typeof dogSearchSchema>;

type RawSearchParams = Record<string, string | string[] | undefined>;

export function parseDogSearch(searchParams: RawSearchParams): DogSearch {
  return dogSearchSchema.parse(searchParams);
}

export function dogsHref(search: DogSearch): `/dogs?${string}` {
  const params = new URLSearchParams();
  if (search.hypoallergenic !== undefined) {
    params.set("hypoallergenic", String(search.hypoallergenic));
  }
  params.set("sort", search.sort);
  params.set("page", String(search.page));
  return `/dogs?${params.toString()}`;
}
